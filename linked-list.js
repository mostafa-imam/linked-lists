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
        let counter = 0;
        let temp = this.head;

        while (temp !== null) {
            counter++;
            temp = temp.nextNode;
        }

        return counter;
    }

    getHead() {
        if (this.head === null) {
            return undefined;
        };

        return this.head.value;
    }

    tail() {
        let temp = this.head;

        if (temp === null) {
            return undefined;
        }

        while (temp.nextNode !== null) {
            temp = temp.nextNode;
        }

        return temp.value;
    }

    at(index) {
        let counter = 0;
        let temp = this.head;

        while (temp !== null) {

            if (counter === index) {
                return temp.value;
            }

            counter++;

            temp = temp.nextNode;
        }

        return undefined;
    }

    pop() {
        if (this.head === null) {
            return undefined;
        }

        let value = this.head.value;
        let next = this.head.nextNode;
        this.head = next;
        return value;
    }

    contains(value) {
        let temp = this.head;

        while (temp !== null) {
            if (temp.value === value) {
                return true;
            }

            temp = temp.nextNode;
        }

        return false;
    }

    findIndex(value) {
        let temp = this.head;
        let counter = 0;

        while (temp !== null) {
            if (temp.value === value) {
                return counter;
            }
            counter++;
            temp = temp.nextNode;
        }

        return -1;
    }

    toString() {
        let temp = this.head;

        if (temp === null) return "";

        let returned = '';

        while (temp !== null) {
            returned = returned + this.formatNode(temp.value);
            temp = temp.nextNode;
        }

        return returned + 'null';
    }

    formatNode(value = '') {
        return `( ${value} ) -> `
    }
}

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());