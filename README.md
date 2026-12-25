# Room Password

Set `ROOM_PASSWORD` in `.env.local`:

```env
ROOM_PASSWORD=your-password
```

Start the app with `bun dev`, then point your NFC tag to its HTTPS URL.

Anyone who can open that URL can see and copy the password, so only use this
for a password you are comfortable sharing with everyone who can access it.
