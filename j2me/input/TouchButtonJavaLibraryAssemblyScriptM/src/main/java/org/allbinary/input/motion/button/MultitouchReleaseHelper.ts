/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 *
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 *
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 *
 * Created By: Travis Berthelot
 * 
 */
// Generated Code Do Not Modify
// package org.allbinary.input.motion.button
// import org.allbinary.game.input.event.GameKeyEvent

@global export class MultitouchReleaseHelper extends ReleaseHelper {

    jclassName(): string {
        return "org.allbinary.input.motion.button.MultitouchReleaseHelper";
    }
    

    jinit_MultitouchReleaseHelper_1(touchButtonRecognizer: TouchButtonRecognizer | null): MultitouchReleaseHelper {
        if (JThrowable.pending !== null) return this;
        super.jinit_ReleaseHelper_1(touchButtonRecognizer);
        return this;
    }
    

    release(touchButtonInput: TouchButtonInput | null, deviceId: i32): void {
        if (JThrowable.pending !== null) return;
        let cancelTouchButtonInput: TouchButtonInput | null = jnp<CancelTouchButtonInputFactory | null>(CancelTouchButtonInputFactory.getInstance()).getCancel(touchButtonInput); if (JThrowable.pending !== null) return;
        let nextTouchButtonInput: TouchButtonInput | null = null;
        let gameKeyEvent: GameKeyEvent | null = null;
        for (let index: i32 = this.touchButtonRecognizer!.currentlyPressedTouchButtonSingleton!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            { const jt = this.touchButtonRecognizer!.currentlyPressedTouchButtonSingleton!.get(index); if (JThrowable.pending !== null) return; nextTouchButtonInput = jt; }; if (JThrowable.pending !== null) return;
            if (cancelTouchButtonInput == nextTouchButtonInput) {
                { const jt = nextTouchButtonInput!.getGameKeyEvent(); if (JThrowable.pending !== null) return; gameKeyEvent = jt; }; if (JThrowable.pending !== null) return;
                this.touchButtonRecognizer!.upGameKeyEventHandler!.fireEvent(gameKeyEvent); if (JThrowable.pending !== null) return;
                jnp(this.touchButtonRecognizer!.upGameKeyEventHandler!.getInstanceForDevice(deviceId)).fireEvent(gameKeyEvent); if (JThrowable.pending !== null) return;
                this.touchButtonRecognizer!.currentlyPressedTouchButtonSingleton!.removeAt(index); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

