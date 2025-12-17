basic.forever(function () {
    if (input.buttonIsPressed(Button.AB)) {
        basic.showIcon(IconNames.Yes)
    }
    if (input.buttonIsPressed(Button.A)) {
        basic.showIcon(IconNames.No)
    }
    if (input.buttonIsPressed(Button.B)) {
        basic.showIcon(IconNames.No)
    }
})
