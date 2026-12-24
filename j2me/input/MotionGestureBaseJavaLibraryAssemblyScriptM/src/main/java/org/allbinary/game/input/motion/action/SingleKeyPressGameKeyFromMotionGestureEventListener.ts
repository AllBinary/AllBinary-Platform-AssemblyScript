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
// package org.allbinary.game.input.motion.action
// import org.allbinary.game.input.CompleteMotionGestureInputEvent
// import org.allbinary.game.input.CompleteMotionGestureInputEventListener
// import org.allbinary.game.input.event.GameKeyEvent
// import org.allbinary.game.input.event.PressGameKeyEventHandler
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventStrings
// import org.allbinary.string.CommonStrings

@global export class SingleKeyPressGameKeyFromMotionGestureEventListener extends CompleteMotionGestureInputEventListener {

    jclassName(): string {
        return "org.allbinary.game.input.motion.action.SingleKeyPressGameKeyFromMotionGestureEventListener";
    }
    logUtil: LogUtil | null = null;

    jfields_SingleKeyPressGameKeyFromMotionGestureEventListener(): void {
    this.logUtil = LogUtil.getInstance();
    }

    jinit_SingleKeyPressGameKeyFromMotionGestureEventListener_0(): SingleKeyPressGameKeyFromMotionGestureEventListener {
        super.jinit_CompleteMotionGestureInputEventListener_0();
        this.jfields_SingleKeyPressGameKeyFromMotionGestureEventListener();
        return this;
    }
    

    onEvent(eventObject: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        ForcedLogUtil.log(jnp<EventStrings | null>(EventStrings.getInstance()).PERFORMANCE_MESSAGE, this); if (JThrowable.pending !== null) return;
    }
    

    onCompleteMotionGestureInputEvent(completeMotionGestureInputEvent: CompleteMotionGestureInputEvent | null): void {
        if (JThrowable.pending !== null) return;
        do {
            let gameKeyCompleteMotionGestureInputEvent: GameKeyCompleteMotionGestureInputEvent | null = changetype<GameKeyCompleteMotionGestureInputEvent | null>(completeMotionGestureInputEvent);
            let gameKeyEvent: GameKeyEvent | null = jnn(gameKeyCompleteMotionGestureInputEvent).getGameKeyEvent(); if (JThrowable.pending !== null) break;
            jnn(PressGameKeyEventHandler.getInstance()).fireEvent(gameKeyEvent); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, "onCompleteMotionGestureInputEvent", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

