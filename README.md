# portfolio-backend

Here is the [LIVE DEMO] (https://portfolio-backend-149x.onrender.com/)

## What is localStrategy

**Local Strategy** is the Passport strategy responsible for authenticating a user using their local credentials, usually an email (or username) and password. It tells Passport which authentication method to use. Local Strategy doesn't itself store passwords or create JWTs. It checks the credentials and reports whether authentication succeeded.

- PassportJS is the authentication framework.
- Local Strategy is one method Passport uses to authenticate users.
- bcrypt checks whether the password is correct.

## What is done()?

done() is a callback function provided by Passport to the strategy. **It reports the result of the authentication process back to Passport.** 
While Local Strategy checks the user's identity, done() reports the result once the check is finished. And we have here 3 possible results: 
- Authentication fails : done(null, false)
- Authentication succeeds : done(null, user)
- An unexpected error occurs: done(err)

## Why do login failures use the same message?
this is mainly due to security concerns in case there are evidoers who want to discover which people have accounts on the website.
They could enter different email addresses and observe the responses.
- If the response says "Email address not found", they know that email is not registered.
- If the response says "Incorrect password", they know that email belongs to an existing user.
This is called **user enumeration** .This makes harder to discover which email addresses have registered accounts.