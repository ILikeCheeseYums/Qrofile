function SlideTile() {
  let titleText = "Welcome to my site!  •  ";
  setInterval(() => {
    titleText = titleText.slice(1) + titleText[0];
    document.title = titleText;
  }, 500);
  
}
