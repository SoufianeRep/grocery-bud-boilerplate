import { Controller } from "@hotwired/stimulus";

export default class ListItemController extends Controller {
    removeItem() {
        this.element.remove();
    }
}