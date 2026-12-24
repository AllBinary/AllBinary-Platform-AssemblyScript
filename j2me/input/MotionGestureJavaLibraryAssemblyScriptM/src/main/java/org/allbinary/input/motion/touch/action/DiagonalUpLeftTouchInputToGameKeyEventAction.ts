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
// package org.allbinary.input.motion.touch.action
// import org.allbinary.game.input.PlatformInputMappingFactory
// import org.allbinary.game.input.motion.action.GameKeyCompleteMotionGestureInputEvent
// import org.allbinary.input.motion.gesture.TouchMotionGestureFactory
// import org.allbinary.logic.NullUtil

@global export class DiagonalUpLeftTouchInputToGameKeyEventAction extends GameKeyCompleteMotionGestureInputEvent {

    jclassName(): string {
        return "org.allbinary.input.motion.touch.action.DiagonalUpLeftTouchInputToGameKeyEventAction";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DiagonalUpLeftTouchInputToGameKeyEventAction.jclinitDone) return;
        const jsaved = JThrowable.take(); DiagonalUpLeftTouchInputToGameKeyEventAction.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DiagonalUpLeftTouchInputToGameKeyEventAction.jclinitDone = true;
        DiagonalUpLeftTouchInputToGameKeyEventAction.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        DiagonalUpLeftTouchInputToGameKeyEventAction.jclinit();
        return DiagonalUpLeftTouchInputToGameKeyEventAction.jv_instance;
    }
    static set instance(value: Object | null) {
        DiagonalUpLeftTouchInputToGameKeyEventAction.jclinit();
        DiagonalUpLeftTouchInputToGameKeyEventAction.jv_instance = value;
    }
    static jclinit_instance(): void {
        DiagonalUpLeftTouchInputToGameKeyEventAction.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    

    static getInstance(): GameKeyCompleteMotionGestureInputEvent | null {
        if (JThrowable.pending !== null) return null;
        if (DiagonalUpLeftTouchInputToGameKeyEventAction.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new DiagonalUpLeftTouchInputToGameKeyEventAction().jinit_DiagonalUpLeftTouchInputToGameKeyEventAction_0(); if (JThrowable.pending !== null) return null; DiagonalUpLeftTouchInputToGameKeyEventAction.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<GameKeyCompleteMotionGestureInputEvent | null>(DiagonalUpLeftTouchInputToGameKeyEventAction.instance);
    }
    

    jinit_DiagonalUpLeftTouchInputToGameKeyEventAction_0(): DiagonalUpLeftTouchInputToGameKeyEventAction {
        if (JThrowable.pending !== null) return this;
        super.jinit_GameKeyCompleteMotionGestureInputEvent_3("Diagonal Up Left Action", jnp<TouchMotionGestureFactory | null>(TouchMotionGestureFactory.getInstance()).DIAGONAL_UP_LEFT, jnp<PersistentInputMapping | null>(jnp<PlatformInputMappingFactory | null>(PlatformInputMappingFactory.getInstance()).getPersistentInputMappingInstance()).getInputMapping()); if (JThrowable.pending !== null) return this;
        return this;
    }
}

