import { Progress } from './Progress.js';

const container = document.getElementById('progress-container');
const valueInput = document.getElementById('value-input');
const animateToggle = document.getElementById('animate-toggle');
const hideToggle = document.getElementById('hide-toggle');

const progress = new Progress(container, {
    value: Number(valueInput.value),
    animated: animateToggle.checked,
    hidden: hideToggle.checked,
});

    valueInput.addEventListener('input', (e) => {
        let raw = e.target.value;
    
        if (raw === '') {
            progress.setValue(0);
            return;
        }
    
        let num = Number(raw);
        if (num > 100) {
            num = 100;
            e.target.value = 100;
        } else if (num < 0) {
            num = 0;
            e.target.value = 0;
        }
    
        progress.setValue(num);
    });
    
    valueInput.addEventListener('blur', (e) => {
        if (e.target.value === '') {
            e.target.value = 0;
        }
    });
    
    animateToggle.addEventListener('change', (e) => {
        progress.setAnimated(e.target.checked);
    });
    
    hideToggle.addEventListener('change', (e) => {
        progress.setHidden(e.target.checked);
    });