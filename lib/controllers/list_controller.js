import { Controller } from "@hotwired/stimulus";

export default class ListController extends Controller {
    static targets = ['input', 'list'];

    addItem(event) {
        event.preventDefault();
        const itemName = this.inputTarget.value.trim();
        if (itemName === "") return;

        const item = `
         <li class="list-group-item list-group-item-action d-flex justify-content-between align-items-center py-3" data-controller="list-item">
            <span class="fw-medium">${itemName}</span>
		    <i
	            role="button"
	            class="fa-solid fa-skull-crossbones text-danger"
	            data-action="click->list-item#removeItem"
            ></i>
        </li>
        `
        this.listTarget.insertAdjacentHTML('beforeend', item);

        // for next session
        const template = document.querySelector('#elTemplate');
        const clone = template.content.cloneNode(true);
        clone.querySelector('span').textContent = itemName;
        this.listTarget.appendChild(clone);


        this.inputTarget.value = "";
    }
}