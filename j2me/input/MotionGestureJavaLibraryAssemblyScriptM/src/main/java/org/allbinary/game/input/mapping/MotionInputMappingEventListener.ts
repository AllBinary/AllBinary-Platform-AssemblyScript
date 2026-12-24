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
// package org.allbinary.game.input.mapping
// import org.allbinary.game.input.mapping.event.InputMappingEvent
// import org.allbinary.game.input.mapping.event.InputMappingEventListenerInterface
// import org.allbinary.game.input.motion.action.GameKeyCompleteMotionGestureInputEventFactory
// import org.allbinary.input.motion.button.BasicTouchInputFactory
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventStrings

@global export class MotionInputMappingEventListener extends JObject implements InputMappingEventListenerInterface {

    jclassName(): string {
        return "org.allbinary.game.input.mapping.MotionInputMappingEventListener";
    }

    jinit_MotionInputMappingEventListener_0(): MotionInputMappingEventListener {
        super.jinit_JObject_0();
        return this;
    }
    

    onEvent(eventObject: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        ForcedLogUtil.log(jnp<EventStrings | null>(EventStrings.getInstance()).PERFORMANCE_MESSAGE, this); if (JThrowable.pending !== null) return;
    }
    

    onInputMappingEvent(inputMappingEvent: InputMappingEvent | null): void {
        if (JThrowable.pending !== null) return;
        jnp<GameKeyCompleteMotionGestureInputEventFactory | null>(GameKeyCompleteMotionGestureInputEventFactory.getInstance()).updateAll(); if (JThrowable.pending !== null) return;
        jnp<BasicTouchInputFactory | null>(BasicTouchInputFactory.getInstance()).updateAll(inputMappingEvent!.getInputToGameKeyMapping()); if (JThrowable.pending !== null) return;
    }
}

