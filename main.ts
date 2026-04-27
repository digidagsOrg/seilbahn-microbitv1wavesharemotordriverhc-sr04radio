radio.onReceivedNumber(function (receivedNumber) {
    // hole Seilbahn zurück
    if (receivedNumber == 1 && arrived == 0) {
        basic.showNumber(1)
        MotorDriver.MotorStop(Motor.A)
        basic.pause(500)
        MotorDriver.MotorRun(Motor.A, Dir.backward, 4)
    }
})
input.onButtonPressed(Button.A, function () {
    arrived = 0
    basic.pause(100)
    MotorDriver.MotorRun(Motor.A, Dir.forward, 4)
})
let dictance = 0
let arrived = 0
arrived = 1
radio.setGroup(11)
basic.showIcon(IconNames.Heart)
basic.forever(function () {
    basic.pause(500)
    // P0 = Trigger
    pins.digitalWritePin(DigitalPin.P0, 0)
    control.waitMicros(4)
    // Trigger
    pins.digitalWritePin(DigitalPin.P0, 1)
    control.waitMicros(10)
    // P1 = Echo
    dictance = 34 * (pins.pulseIn(DigitalPin.P1, PulseValue.High) / 2000)
    serial.writeValue("distance", dictance)
    // Seilbahn wird erkannt
    if (dictance < 5 && arrived < 0) {
        arrived = 1
        MotorDriver.MotorStop(Motor.A)
        basic.showNumber(0)
    }
})
