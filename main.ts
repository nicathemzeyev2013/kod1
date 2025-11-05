control.onEvent(EventBusSource.MICROBIT_ID_BUTTON_A, EventBusValue.MICROBIT_EVT_ANY, function () {
    control.waitMicros(4)
})
control.inBackground(function () {
    control.waitForEvent(control.eventTimestamp(), 13)
})
