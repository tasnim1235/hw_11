


const elements = document.getElementsByClassName("container");

function createAppend(parent, tagName, count) {

    for (let i = 1; i <= count; i++) {
        const create = document.createElement(tagName);
        create.textContent = "number " + i;
        parent.append(create);
    }
}

createAppend(elements[0], "div", 10);

``