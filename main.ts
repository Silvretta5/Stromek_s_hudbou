input.onButtonPressed(Button.A, function () {
    music.play(music.stringPlayable("E E E - E E E - E G C D E - - - ", 200), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    rezim = (rezim + 1) % 4
    if (rezim == 0) {
        strip.showRainbow(1, 360)
    }
    if (rezim == 1) {
        strip.showColor(neopixel.colors(NeoPixelColors.Red))
    }
    if (rezim == 2) {
        strip.showColor(neopixel.colors(NeoPixelColors.Green))
    }
    if (rezim == 3) {
        strip.showColor(neopixel.colors(NeoPixelColors.White))
    }
})
let rezim = 0
let strip: neopixel.Strip = null
pins.setAudioPinEnabled(false)
strip = neopixel.create(DigitalPin.P0, 6, NeoPixelMode.RGB)
strip.setBrightness(60)
strip.showRainbow(1, 360)
basic.forever(function () {
    strip.rotate(1)
    strip.show()
    basic.pause(200)
})
