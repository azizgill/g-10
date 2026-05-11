const add = (a, b) => a + b;
console.log(add(7, 4));

const obj = {
    name: "JavaScript",
    show: function() {
        setTimeout(() => {
            console.log(this.name);
        }, 1000);
    }
};

obj.show();
