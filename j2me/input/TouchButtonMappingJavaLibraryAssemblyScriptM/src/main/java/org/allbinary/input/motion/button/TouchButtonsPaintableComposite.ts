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
// import org.allbinary.game.input.CompleteMotionGestureInputEvent
// import org.allbinary.game.input.CompleteMotionGestureInputEventHandler
// import org.allbinary.game.input.CompleteMotionGestureInputEventListenerInterface
// import org.allbinary.game.input.GameKey
// import org.allbinary.game.input.mapping.InputMappingInterface
// import org.allbinary.game.input.motion.action.GameKeyCompleteMotionGestureInputEvent
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.paint.ProcessPaintable
// import org.allbinary.input.motion.gesture.MotionGestureInput
// import org.allbinary.input.motion.gesture.TouchMotionGestureFactory
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventStrings
// import org.allbinary.string.CommonStrings
// import org.allbinary.time.TimeDelayHelper

@global export class TouchButtonsPaintableComposite extends ProcessPaintable implements CompleteMotionGestureInputEventListenerInterface {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchButtonsPaintableComposite";
    }
    logUtil: LogUtil | null = null;
    commonStrings: CommonStrings | null = null;
    inputMappingInterface: InputMappingInterface | null = null;
    touchButtonsPaintable: TouchButtonsMappingPaintable | null = null;
    timeHelper: TimeDelayHelper | null = null;
    released: bool = false;
    METHOD_NAME: string | null = null;
    RELEASE: string | null = null;
    FAST_REPEAT: string | null = null;
    IGNORE: string | null = null;

    jfields_TouchButtonsPaintableComposite(): void {
    this.logUtil = LogUtil.getInstance();
    this.commonStrings = CommonStrings.getInstance();
    
    
    this.timeHelper = new TimeDelayHelper().jinit_TimeDelayHelper_1(250);
    this.released = true;
    this.METHOD_NAME = "onCompleteMotionGestureInputEvent";
    this.RELEASE = "Ignoring: MotionGestureInput Release";
    this.FAST_REPEAT = "Ignoring: MotionGestureInput Repeated To Quickly";
    this.IGNORE = "Ignoring: Until Released";
    }
    

    jinit_TouchButtonsPaintableComposite_2(inputMappingInterface: InputMappingInterface | null, basicColor: BasicColor | null): TouchButtonsPaintableComposite {
        if (JThrowable.pending !== null) return this;
        super.jinit_ProcessPaintable_0();
        this.jfields_TouchButtonsPaintableComposite();
        this.inputMappingInterface = inputMappingInterface;
        jnp<CompleteMotionGestureInputEventHandler | null>(CompleteMotionGestureInputEventHandler.getInstance()).addListenerInterface(this); if (JThrowable.pending !== null) return this;
        { const jt = new TouchButtonsMappingPaintable().jinit_TouchButtonsMappingPaintable_1(basicColor); if (JThrowable.pending !== null) return this; this.touchButtonsPaintable = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    onEvent(eventObject: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        ForcedLogUtil.log(jnp<EventStrings | null>(EventStrings.getInstance()).PERFORMANCE_MESSAGE, this); if (JThrowable.pending !== null) return;
    }
    

    onCompleteMotionGestureInputEvent(completeMotionGestureInputEvent: CompleteMotionGestureInputEvent | null): void {
        if (JThrowable.pending !== null) return;
        do {
            jnn(this.logUtil).putF(jnn(this.commonStrings).START, this, "onCompleteMotionGestureInputEvent"); if (JThrowable.pending !== null) break;
            let touchMotionGestureFactory: TouchMotionGestureFactory | null = TouchMotionGestureFactory.getInstance(); if (JThrowable.pending !== null) break;
            let gameKeyCompleteMotionGestureInputEvent: GameKeyCompleteMotionGestureInputEvent | null = changetype<GameKeyCompleteMotionGestureInputEvent | null>(completeMotionGestureInputEvent);
            let gameKey: GameKey | null = jnn(gameKeyCompleteMotionGestureInputEvent).getGameKey(); if (JThrowable.pending !== null) break;
            let motionGestureInput: MotionGestureInput | null = jnn(completeMotionGestureInputEvent).getMotionGestureInput(); if (JThrowable.pending !== null) break;
            if (motionGestureInput == jnn(touchMotionGestureFactory).RELEASED) { if (JThrowable.pending !== null) break;
                jnn(this.logUtil).putF(this.RELEASE, this, this.METHOD_NAME); if (JThrowable.pending !== null) break;
                this.released = true;
                return;
            } if (JThrowable.pending !== null) break;
            if (motionGestureInput == jnn(TouchMotionGestureFactory.getInstance()).NO_MOTION && !jnn(this.timeHelper).isTimeTNT()) { if (JThrowable.pending !== null) break;
                jnn(this.logUtil).putF(this.FAST_REPEAT, this, this.METHOD_NAME); if (JThrowable.pending !== null) break;
                return;
            } if (JThrowable.pending !== null) break;
            if (!this.released) {
                jnn(this.logUtil).putF(this.IGNORE, this, this.METHOD_NAME); if (JThrowable.pending !== null) break;
                return;
            } if (JThrowable.pending !== null) break;
            this.released = false;
            { const jarg1 = JObject.jtoString(jnn(jnn(jnn(jnn(new StringMaker().jinit_StringMaker_0()).append("GameKey: ")).append(jnn(StringUtil.getInstance()).toString1(gameKey))).append(" MotionGestureInput: ")).append(jnn(StringUtil.getInstance()).toString1(motionGestureInput))); if (JThrowable.pending !== null) break; jnn(this.logUtil).putF(jarg1, this, this.METHOD_NAME); } if (JThrowable.pending !== null) break;
            jnn(this.inputMappingInterface).processInputMapping(gameKey, motionGestureInput); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.METHOD_NAME, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    process(): void {
        if (JThrowable.pending !== null) return;
        jnp<CompleteMotionGestureInputEventHandler | null>(CompleteMotionGestureInputEventHandler.getInstance()).removeListener(this); if (JThrowable.pending !== null) return;
    }
}

