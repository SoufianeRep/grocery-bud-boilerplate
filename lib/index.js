import { Application } from '@hotwired/stimulus';
import ListController from "./controllers/list_controller.js";
import ListItemController from "./controllers/list_item_controller.js";

window.Stimulus = Application.start();
Stimulus.register('list', ListController);
Stimulus.register('list-item', ListItemController);


// Create a new `list-item` controller and registers it in index.js (here)
// Listen to a click event a delete button ( that we will have to credate)
// Remove the item from the list