import { Node } from "./linked-list-node.js";

class LinkedList {

    constructor() {
        this.head = null;
    }

    append(value) {
        const node = new Node();
        node.value = value;

        if (this.head === null) {
            this.head = node;
            return;
        }

        let temp = this.head;

        while (temp.nextNode !== null) {
            temp = temp.nextNode
        }

        temp.nextNode = node;
    }

    prepend(value) {
        const node = new Node();
        node.value = value;

        if (this.head === null) {
            this.head = node;
            return;
        }

        let temp = this.head;
        this.head = node;
        this.head.nextNode = temp;
    }

    size() {

    }

    head() {

    }

    tail() {

    }

    at(index) {

    }

    pop() {

    }

    contains(value) {

    }

    findIndex(value) {

    }

    toString() {

    }
}

const list = new LinkedList();
list.append("dog");
list.append("cat");
console.log(list);

list.prepend("horse");
console.log(list.head);
console.log(list.head.nextNode);

