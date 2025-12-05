{/* <script> */}
        // create an html element using react mention tag name, attribute and text content inside it
        const heading = React.createElement("h1",  {id:'title', xyz: 'abc'},"Hello World from React"); // typeof heading is object
        // get the root element and ask ReactDOM to use it as a root container
        const root = ReactDOM.createRoot(document.getElementById('root'));
        //now render the html element created by react in the root div by reactdom
        root.render(heading);
    {/* </script> */}
    // updating the dom is the costliest thing in web development

    console.log(heading);

    const parentChildCombination = React.createElement("div",  {id:'parent'},
        React.createElement("div", {id: 'child'},
            [React.createElement("h1", {key:'h1tag', className:'h1tag'}, "I am h1 tag"), // key is like className to diffentiate between siblings at same level
            React.createElement("h2", {key: 'h2tag'}, "I am h2 tag")]// key is an attribute that can not be seen on DOM
        )
    );

    root.render(parentChildCombination);

    