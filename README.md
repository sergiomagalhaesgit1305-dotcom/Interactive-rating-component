### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Select and submit a number rating
- See the "Thank you" card state after submitting a rating

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library

### What I learned

Learned how to save a value and show it in text, also learned how to hide and display a div

submit.addEventListener("click", function () {
    if (ratingResult === 0) {
        return;
    }
    
    showThankYouCard();
});

A better understanding on how to organize the code in html and css


### Continued development

Better understanding of javascript
