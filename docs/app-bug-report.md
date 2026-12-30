# JamiiPay app: bug report

- **APK checked:** `JamiiPay-testnet.apk`, version 0.1.2, package `com.jamiipay.jamiipay`
- **Server checked:** `https://jamiipay-api.codechi.net`
- **Code checked:** this repo at `95a264b` (app version 0.1.0)
- **Date:** 30 December 2026

No code was changed. This is a list only.

## Read this first

**The APK was not built from the code in this repo.** The APK is 0.1.2 and has screens and API calls that don't exist here (sign-in sessions, guardian invites, printed codes, import wallet, on-chain mode). The APK's own build record says it was built outside any git repo. The live server is also newer than the server code here.

So each bug has a label:

| Label | Meaning |
|---|---|
| **SEEN** | Found in the APK file or on the live server |
| **CODE** | Found by reading this repo. The newer code may have fixed it already, so check there first |
| **CHECK** | Likely, but needs a test to be sure |

**What was not done:** the app was not run on a phone, no test payments were made, and the repo's tests were not run. The live server got read-only requests only. There is a phone test list at the end.

**First thing needed:** push the 0.1.2 app code and the live server code, so these can be checked against what is really running.

## Fix first

1. S1 to S4: ways to get money that was never paid in, or to be paid twice
2. S5 to S7: claims and group payouts that say "sent" when nothing was sent
3. S8 to S10: ways into someone else's wallet
4. A1: a retry after a slow connection pays twice
5. A2 and A3: the wallet key can be lost
6. L1: the exchange rate on the live server is 16 days old

---

## 1. Seen in the APK or on the live server

**L1. The exchange rate is 16 days old. SEEN, high**
`GET /fx/rate` returns 129.25 with `updated_at` 2026-12-14 20:00 UTC. The value is the same number that is hard-coded in this repo. The review screens would show it as about "377h ago", while the send screen text says "live, locked at confirm".

**L2. Fingerprint unlock can't work on Android. SEEN, high**
`MainActivity` is a `FlutterActivity`. The fingerprint plugin (`local_auth`) needs a `FlutterFragmentActivity` and returns an error without it. The app hides that error, so the user only sees "Couldn't confirm your biometrics". Confirm on a phone.
Repo: `MainActivity.kt`, `local_auth_service.dart`.

**L3. Android users probably get no notifications. SEEN, high**
- The APK has no push service (no Firebase messaging, no `jamiipay/push` handler), so nothing arrives when the app is closed.
- On Android 13 and newer an app must ask before it can show notifications. No such request was found in the app's own code. The plugin has it, but nothing appears to call it.
- The server only accepts Apple-style 64-character tokens (`push.rs`, `register_token`, CODE), so Android tokens would be refused anyway.

**L4. A real-looking M-Pesa paybill is shown in a test app. SEEN, high, CHECK**
The Receive screen and share text say "Or pay by M-Pesa paybill 4 088 990". The app also says "Test money only". If that paybill is live, people can send real money to it. If it belongs to someone else, the money goes to them. In this repo nothing handles a payment made directly to the paybill, so it would never be credited.

**L5. The server answers over plain HTTP. SEEN, medium**
`http://jamiipay-api.codechi.net/health` returns 200 and does not redirect to HTTPS. Turn on the HTTPS redirect. The repo's Android manifest also allows plain HTTP (`usesCleartextTraffic="true"`). The APK's manifest does not.

**L6. The APK only installs on 64-bit phones. SEEN, medium**
It contains `arm64-v8a` only. Older and cheaper 32-bit phones can't install it.

**L7. Bad claim links show raw JSON. SEEN, low**
Opening `/claim/<wrong code>` in a browser shows `{"error":"claim not found"}` instead of a page.

**L8. Demo and unfinished text is still in the app. SEEN, low**
- "Yusuf Omar" is a built-in demo person in Search. Typing something close to "yusuf" is treated as a match for a real contact.
- "Closed-app ... alerts arrive by remote push once it is provisioned on the server" is an internal note shown to users.
- "Use Face ID / Touch ID" is iPhone wording shown on Android.
- "Support chat is coming soon", while other text says "Chat with support".
- The app's name under its icon is lowercase `jamiipay`.

**L9. Changing the language does nothing. CODE, medium**
The language screen offers Kiswahili, Somali, Arabic and French and says "Applies across JamiiPay immediately" (this text is also in the APK). The repo has no translations at all.

**Good news from the live server:** every wallet and group page I tried without signing in returned 401, including the live balance connection. Still check that a signed-in user can't use *another* user's wallet id, member id or group id (see S8).

---

## 2. Server: money

**S1. A fake M-Pesa message can add money to a wallet. CODE, critical**
`mpesa.rs:167`, `stk_callback`. The callback doesn't check that it came from Safaricom. The app is given the `checkout_request_id`, so a user can start a top-up, not pay, and send a fake "success" with that id.
It also never compares the amount paid with the amount requested. A late "failed" message marks an already credited deposit as failed.

**S2. A cash-out can be paid and refunded. CODE, critical**
`send_to_mpesa.rs:40`, `b2c_timeout`. A timeout from Safaricom is treated as a failure and refunded at once. A timeout means "not known yet". If the payout then succeeds, that message is ignored, and the customer has both the M-Pesa money and the refund.
These callbacks also don't check the sender, so a fake "failed" message gives a refund to anyone who learns the `conversation_id`.

**S3. Group "send to everyone" can create money. CODE, critical**
`groups.rs:948`. `amount × number of people` is not checked for overflow. In a release build it wraps round. Example: 3 recipients × 6148914691236517206 cents gives a total of **2 cents**, so the sender pays 2 cents and each person is credited the huge amount. Recipients are not checked to be in the group, and the same person can be listed twice.
No money route has a maximum amount, and the database has no rule that a balance can't go below zero.

**S4. An expired claim can be refunded twice. CODE, critical**
`escrow.rs:159`, `expire_stale`. It reads the pending claims, then sets them to expired without checking they are still pending. Two requests at the same moment (two phones, or a fast double refresh) both refund. `settle_claim` (line 342) has the same gap, so a claim can be cancelled and claimed at the same time.

**S5. Claiming money never sends any money. CODE, critical**
`escrow.rs:328`, `settle_claim`. It marks the claim as claimed and says "On its way ... being sent to your number", but no M-Pesa payout is made. The sender has lost the money and the recipient gets nothing.
It also accepts any phone number, not only the one the money was sent to.

**S6. The person being paid can't get the claim link. CODE, high**
Nothing sends the link by SMS or email. The server returns the code to the sender's app, and the app ignores it (`wallet_flow.dart`, `_sendToUnregistered`). "Remind them" only shows a message. In practice every claim expires.

**S7. Group withdrawals say "Paid out" but pay nobody. CODE, critical**
`groups.rs:831`, `execute_withdrawal`. The pot goes down, but "Pay to" is only typed text and no payment is made. There is no ledger record either, so the money can't be traced.

**S11. A cash-out can be sent but not recorded. CODE, high**
`cash_out.rs:189`. Safaricom is called in the middle of the database save. If the save then fails, the customer gets the money and their balance is restored. The wallet row also stays locked while waiting for Safaricom. Save it as pending first, then call Safaricom.

**S12. Paid top-ups can be lost for good. CODE, high**
`card_topup.rs:198` and both M-Pesa callbacks always reply "received", even when saving failed. Stripe and Safaricom then never retry. Nothing checks for missed payments later. If the M-Pesa prompt is sent but saving its record fails, the payment can't be matched to anyone.

**S13. Card refunds and chargebacks are ignored. CODE, high**
Only `checkout.session.completed` is handled. A customer can top up, spend the money, then get their card payment back. Cancelled or expired checkouts stay "pending" forever.

**S14. The Stripe return page points to a developer's laptop. CODE, medium**
If `PUBLIC_BASE_URL` is not set, users are sent to `http://Ochiengs-MacBook-Pro.local:8081`. Check that it is set on the live server.

**S15. The same payment sent twice at once gives an error. CODE, medium**
Two requests with the same `idempotency_key` at the same moment: the second gets a 500 error instead of the original result. The same key with a different amount returns the old result and no warning.

**S16. Two people paying each other at the same time can fail. CODE, medium**
`wallets.rs:315`. A pays B while B pays A: each locks their own wallet first, then waits for the other. One gets a 500 error. Lock wallets in a fixed order.

**S17. Fees disappear. CODE, medium**
The $0.04 fee is taken from the sender but not added to any account or recorded as income, so the books don't balance.

**S18. The rate is written in four places. CODE, medium**
129.25 is hard-coded in `fx.rs`, `cash_out.rs`, `mpesa.rs` and `escrow.rs`. The app says "Rate locked", but the server uses its own number at the time of payment.

**S19. The shillings shown and sent can differ by 1. CODE, low**
The app rounds, the server rounds down. For $3 the app shows KSh 385 and the server sends 384.

---

## 3. Server: security

**S8. Routes trust whatever id the caller sends. CODE, critical, check on the live server**
In this repo no route has sign-in or ownership checks. The live server now has sign-in, so please confirm that **each** route also checks the signed-in wallet is the one being used. Places where the id comes from the request body and is easy to miss:
- `cast_vote`: `member_id` (vote as another member)
- `broadcast`: `sender_wallet_id` (spend another person's money)
- `contribute`: `wallet_id`
- `send_group_message`: `sender_wallet_id`
- `respond_to_invite`: `wallet_id`
- `set_pinned`, `revoke_backup`, `opaque_register_finish`, `cancel_recovery`: no owner check at all

**S9. A backup's secret half can be released with the wrong PIN. CODE, critical**
`backups.rs`, `opaque_login_finish`. The login step isn't tied to the backup it was started for. An attacker can start a login on **their own** backup with their own PIN, then finish it on **the victim's** backup id. The server checks the attacker's PIN and hands over the victim's share.
The backup id is inside the QR code, so anyone who finds a printed QR can do this. They can then guess the PIN offline with no limit. (The APK now asks for a key password on newer backups, which is harder to guess than a PIN.)
Fix idea: save the backup id with the pending login and refuse if it doesn't match.

**S10. Recovery can be started and approved by anyone. CODE, critical**
`recovery.rs`. Knowing a payment name is enough to start. Approving only needs the guardian *type* (for example "device"), with no proof. Anyone can also cancel a real recovery.
The APK has new guardian screens, so this may already be replaced. Please confirm, and check what the public `/recovery/{id}` page shows for a real id.

**S20. PINs can be guessed without limit. CODE, high**
`wallets.rs`, `verify_pin` and `rotate_key` have no attempt limit, although the app says too many tries will lock. What is sent is a plain SHA-256 of a 6-digit PIN, which can be reversed instantly, so the server effectively receives the PIN.

**S21. The backup PIN limit can be dodged. CODE, medium**
`backups.rs`, `deny_and_count`. The attempt count is read, then saved later. Many guesses sent at the same moment count as one.

**S22. The app says guardians are alerted, but nothing alerts them. CODE, medium**
Failed backup attempts are only written to `security_audit`. No message is sent.

**S23. The claim page can be used to inject HTML. CODE, high**
`escrow.rs:299` and `:353`. The recipient address and the typed phone number go into the page without escaping, so a sender can put a fake form or script on a JamiiPay page.
Claim codes are also short (32 bits) with no limit on wrong tries.

**S24. A reply can reveal messages from other chats. CODE, medium**
`messages.rs:139`. `reply_to_id` can be any message id, and its text is shown as the reply preview.

**S25. Backups break after a restart if a key isn't set. CODE, high, CHECK**
`seal.rs`. Without `BACKUP_SEAL_KEY` the server makes a temporary key and only logs a warning. After a restart every saved backup is unreadable. Confirm `BACKUP_SEAL_KEY` and `REQUIRE_SEAL_KEY` are both set.

---

## 4. Server: recovery, groups and the rest

**S26. Recovery never finishes. CODE, critical**
Nothing sets a recovery to "completed" or gives the new phone access. After the 48-hour wait nothing happens. "Reported stolen" is saved but does nothing. The APK mentions finishing recovery, so check the new code.

**S27. A group can get stuck. CODE, high**
- A vetoed vote stays "open" until someone presses execute, and the app hides that button when there is a veto. No new vote can start.
- Votes can't be cancelled and never expire.
- Members who are not on JamiiPay count towards the majority but can't vote, so some votes can never pass.

**S28. Two votes can be open at once. CODE, medium**
Accepting an invite while another vote is open creates a second open vote. The app shows only one, and which one is random (`limit 1` with no order).

**S29. Vote rules can be bent. CODE, high**
- `cast_vote` doesn't check that the vote is still open or that the member belongs to that group.
- In "by contribution" groups, paying in during a vote changes how much your vote counts.

**S30. Removed members are half in, half out. CODE, medium**
They lose what they paid in, can still contribute, and can still see the group. If added again they have two member rows, which gives double messages and wrong totals.

**S31. Group contributions are missing from Activity. CODE, medium**
Money leaves the balance but no transaction is written, so it looks like it vanished.

**S32. Claims show wrongly in Activity. CODE, medium**
After a cancel or expiry, "Held for ..." stays pending forever and no refund line appears. When one claim is settled, every pending claim to the same person is marked settled. The live balance is not updated.

**S33. Key change can report failure after it worked. CODE, high**
`wallets.rs:271`, `rotate_key`. The log is written after the change is saved. If that write fails, the app sees an error and throws the new key away, but the server has already switched to it (see A3).

**S34. Alert settings do nothing. CODE, medium**
SMS, push and email choices are saved, but no code reads them, and there is no SMS or email sender.

**S35. Smaller server bugs. CODE, low**
- Activity stops at 100 transactions. Chat has no paging.
- Deleting a contact who was used in a group invite gives a 500 error.
- The same contact can be added twice.
- Names like `support` or `mpesa` can be registered as payment names.
- Suggested payment names aren't checked, so a suggestion can already be taken.
- Error messages show setting names such as `DARAJA_*` to users.
- After a successful cash-out, the M-Pesa receipt replaces the phone number in Activity.

---

## 5. App: money and wallet key

**A1. Trying again after a timeout pays twice. CODE, critical**
The app gives up after 10 seconds, but the server may still finish. Each new try gets a new `idempotency_key`, so the server treats it as a new payment.
- Cash-out: `cash_out_flow.dart:96`. The message even says "Please try again".
- Scan to pay: `scan_pay_flow.dart`, `_submit`
- Send: `wallet_flow.dart:106`
- M-Pesa prompt: same pattern
- No key at all: group contribute, send to everyone, hold for non-users, savings, card top-up

Keep one key for the payment until it is known to have worked or failed.

**A2. Opening the app offline can wipe the wallet key. CODE, critical**
`app_router.dart`, `_Bootstrap`. If the server can't be reached at launch, a returning user is shown the welcome screen as if they had no wallet. If the connection comes back and they create a wallet there, it overwrites the saved key.

**A3. The key is saved too late. CODE, critical**
`wallet_store.dart`, `createWallet` and `rotateWalletKey`. The server is told about the new key before the phone saves it. If the reply is slow or the app closes, the key is gone. For a new user the payment name is also taken. For a key change, the wallet can't be restored later, because the server expects the lost key and the old backups were cancelled too.

**A4. A successful payment can show as failed. CODE, high**
`sendMoney` and `cashOut` load the transaction list after paying. If only that part fails, the user sees "Could not send" and pays again.

**A5. The Send screen shows the wrong totals. CODE, high**
`send_screen.dart:258`. For $10 it shows "Total debited $10.00" and "They receive $9.96". The review screen and the server do $10.04 and $10.00.
The balance check ignores the fee, so sending your full balance always fails at the end.

**A6. The cash-out review doesn't add up. CODE, medium**
`cash_out_flow.dart:38`. It shows a fee, but "They receive" and "Total debited" are the same amount. The fee is inside the rate.

**A7. A failed cash-out looks like a normal one. CODE, high**
`transaction.dart`. The app only knows "pending" or not. A payment with status `failed` is listed like a completed one, with no sign that it was refunded.

**A8. Contribute can be pressed twice. CODE, high**
`group_flow.dart:231`. There is no loading cover, so a second tap pays again. On a timeout nothing is shown at all. Withdraw, vote, execute, and add or remove member have the same missing timeout message.

---

## 6. App: getting stuck or shown the wrong thing

**A9. Recovery can't be started. CODE, critical**
`recovery_approvals_screen.dart:44`. "Start the wait" stays disabled until there are enough approvals, but approvals are only sent by that same button. The "stop this recovery" screen is a demo with fixed text. The APK looks changed here, so check it.

**A10. The scanner freezes after one scan. CODE, high**
`scan_pay_screen.dart:65`. If you scan, then cancel the review, the camera stays off. You have to leave and come back.

**A11. A changed QR amount is still used. CODE, medium**
Amounts over $1,000,000 are flagged as tampered, but the app carries on with them.

**A12. The payment name check can approve the wrong name. CODE, medium**
`handle_screen.dart:77`. Type "amina", then quickly add a letter while it is checking. The answer for "amina" is applied to the new name: it shows "Available" with the wrong last character.

**A13. PIN setup is easy to get wrong. CODE, high**
- The PIN is asked for once, with no "type it again". A typo locks the user out.
- 000000 and 123456 are accepted.
- Going back leaves six dots filled, and the keypad does nothing until you delete.

**A14. The app lock is weak. CODE, high**
- The wrong-PIN counter resets when the app is closed, so the wait can be skipped.
- The PIN screens for payments have no limit on wrong tries.
- The app locks only when it starts, not when you come back to it.
- If no PIN is saved it opens without asking.

**A15. Loading that never ends. CODE, medium**
The vote screen and recovery approvals keep spinning after an error. The card top-up screen checks forever, because cancelled checkouts never change status (S13).

**A16. Buttons that don't do what they say. CODE, medium**
- "Receipt link copied" copies nothing. This text wasn't found in the APK, so it may be fixed.
- "View all → Activity" on Home opens pending claims, not Activity.
- "View" after cancelling a claim does nothing.
- "Paid out" is also shown after a vote to add or remove a member.

**A17. Activity filters are wrong. CODE, low**
Pending items show under every filter, including "In". Pending payments going out have no minus sign.

**A18. The secret phrase has misleading instructions. CODE, low**
Hide savings says to type the phrase "into Activity search". Activity has no search; it is in the Home search.

**A19. Decimals with a comma are refused in some places. CODE, low**
Send accepts "1,50". Group contributions, withdrawals, scan to pay, and the Receive amount don't. A group withdrawal with an empty field closes with no message.

**A20. Alerts can be missed or repeated. CODE, medium**
- Reconnecting to live balance retries every 3 seconds forever, because the counter resets on each try.
- Every refresh or payment restarts the new-message check, which can swallow an alert.
- Messages that arrive while you're reading a chat are marked unread.

**A21. Signing out leaves things behind. CODE, medium**
Alerts for the old wallet keep coming to that phone, because its push token isn't removed.

**A22. Start-up problems show a blank screen. CODE, medium**
`main.dart`. If any start-up step fails there is no message, only a blank screen.

**A23. Weak protection on older phones. CODE, medium**
Below Android 12 the key is saved without the extra hardware protection and the user isn't told. Nothing stops screenshots of the key or backup screens. Android's automatic backup isn't turned off, which can break saved keys on a new phone (CHECK).

**A24. Raw errors are shown to users. CODE, low**
Several messages print the technical error, for example "Could not create your wallet: $e" and "Could not refresh: $e".

---

## 7. Smart contracts and claim website

The addresses on the live server may use newer contracts than the ones here. All CODE.

**C1. Recovery approvals can be reused. High**
`RecoveryModule.sol`, `initiateRecovery`. Guardians sign only the account and new owner, with no counter, chain or contract address. After a cancel, the same signatures can start it again.

**C2. Recovery can't be started without the owner. High**
`initiateRecovery` must be called by the account itself, but the owner is the one who lost access.

**C3. The contracts accept the same guardian twice. High**
In `GuardianModule` and `RecoveryModule`, one person listed twice can count as two approvals.

**C4. The spending limit isn't enforced. High**
`SpendModule` stores the limit but never checks it. A comment in the file says so.

**C5. Bad signatures crash instead of failing cleanly. Medium**
`SpendModule`, `GuardianModule` and `ServerCosignModule` revert on badly formed signatures, although their comments say they must not.

**C6. Changing the recovery owner changes nothing else. High**
`executeRecovery` updates only its own record. The other modules keep the old owner.

**C7. The claim website doesn't match the server. High**
`web/claim/src/main.ts` calls `/claims/{code}` and shows the form only if the status is `claimed`. The server in this repo has `/claim/{code}` and uses `pending` for money that is ready. The live server does have `/claims/`, so check which status it returns.

---

## 8. Phone test list

Use an Android phone (64-bit), test money only. Note what happens at each step.

1. Install, create a wallet, and read each screen for wrong text.
2. During setup type a payment name, then add a letter quickly (A12).
3. Turn on fingerprint unlock (L2).
4. Press "Send test notification" (L3).
5. Change the language to Kiswahili (L9).
6. Send $1 and compare the Send screen, the review screen and the new balance (A5).
7. Try to send your full balance (A5).
8. Scan a QR, cancel the review, then scan again (A10).
9. Press send, turn on flight mode at once, wait for the error, turn it off, then check Activity **before** trying again (A1).
10. Close the app, turn on flight mode, open it. Don't create a wallet if the welcome screen appears (A2).
11. Leave the app for 5 minutes and come back. Does it ask for a PIN? (A14)
12. Send to a phone number that has no JamiiPay. Does that person get anything? (S6)
13. Make a group, veto a vote, then try to start a new one (S27).
14. Contribute to a group, then look for it in Activity (S31).
