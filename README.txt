QUEEN OF MY HEART — birthday scrapbook website
================================================

QUICK START
1. Extract this ZIP file.
2. Open the folder in VS Code.
3. Double-click index.html to preview it in your browser.
   (For the best development experience, use VS Code's Live Server extension.)

PERSONALISING YOUR PHOTOS
The scrapbook currently has designed photo placeholders.
To use your own photos:
- Put image files in the photos/ folder.
- Open index.html and find the photo-placeholder elements.
- Replace a placeholder div with an img element, for example:
    <img class="user-photo" src="photos/our-photo-1.jpg" alt="A favourite memory">
- Add this rule to style.css:
    .user-photo { width:100%; height:100%; object-fit:cover; display:block; }
- For the hero image, replace the cover-photo placeholder similarly.
You can change the captions directly in index.html.

PERSONALISING LETTERS
Open script.js and edit the three objects in the `letters` array.
You can change the wording, add more letters, and add more letter-tab buttons in index.html.
The current messages are starter copy — make them sound like you.

MUSIC PLAYER
Click "Our song" and choose an audio file from your own device.
The audio is played locally in the browser; it is not uploaded to a server.
For a published site, a visitor would need to select the audio file on their own device.
If you want music to play automatically on the published site, add an audio file you have permission to use
to the music/ folder and update the player in index.html. Most browsers block autoplay with sound,
so keep a visible play control.

PUBLISHING FOR FREE WITH GITHUB PAGES
1. Create or sign in to a GitHub account.
2. Create a new public repository, e.g. queen-of-my-heart.
3. Upload index.html, style.css, script.js, README.txt, and your photos/music folders.
4. Open repository Settings > Pages.
5. Under Build and deployment, choose Deploy from a branch.
6. Select the main branch and /(root), then Save.
7. Wait for GitHub Pages to publish your website. Copy the URL it provides.

PRIVACY
A public GitHub Pages site can be viewed by anyone with its link (and may be discoverable).
Do not upload private, sensitive, or embarrassing photos or information.
Only use photos and audio that you have permission to share.
