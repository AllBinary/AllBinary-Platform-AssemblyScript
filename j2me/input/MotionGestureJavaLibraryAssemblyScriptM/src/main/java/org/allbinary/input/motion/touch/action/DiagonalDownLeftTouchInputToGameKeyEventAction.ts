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

@global export class DiagonalDownLeftTouchInputToGameKeyEventAction extends GameKeyCompleteMotionGestureInputEvent {

    jclassName(): string {
        return "org.allbinary.input.motion.touch.action.DiagonalDownLeftTouchInputToGameKeyEventAction";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DiagonalDownLeftTouchInputToGameKeyEventAction.jclinitDone) return;
        const jsaved = JThrowable.take(); DiagonalDownLeftTouchInputToGameKeyEventAction.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DiagonalDownLeftTouchInputToGameKeyEventAction.jclinitDone = true;
        DiagonalDownLeftTouchInputToGameKeyEventAction.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        DiagonalDownLeftTouchInputToGameKeyEventAction.jclinit();
        return DiagonalDownLeftTouchInputToGameKeyEventAction.jv_instance;
    }
    static set instance(value: Object | null) {
        DiagonalDownLeftTouchInputToGameKeyEventAction.jclinit();
        DiagonalDownLeftTouchInputToGameKeyEventAction.jv_instance = value;
    }
    static jclinit_instance(): void {
        DiagonalDownLeftTouchInputToGameKeyEventAction.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    

    static getInstance(): GameKeyCompleteMotionGestureInputEvent | null {
        if (JThrowable.pending !== null) return null;
        if (DiagonalDownLeftTouchInputToGameKeyEventAction.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new DiagonalDownLeftTouchInputToGameKeyEventAction().jinit_DiagonalDownLeftTouchInputToGameKeyEventAction_0(); if (JThrowable.pending !== null) return null; DiagonalDownLeftTouchInputToGameKeyEventAction.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<GameKeyCompleteMotionGestureInputEvent | null>(DiagonalDownLeftTouchInputToGameKeyEventAction.instance);
    }
    

    jinit_DiagonalDownLeftTouchInputToGameKeyEventAction_0(): DiagonalDownLeftTouchInputToGameKeyEventAction {
        if (JThrowable.pending !== null) return this;
        super.jinit_GameKeyCompleteMotionGestureInputEvent_3("Diagonal Down Left Action", jnp<TouchMotionGestureFactory | null>(TouchMotionGestureFactory.getInstance()).DIAGONAL_DOWN_LEFT, jnp<PersistentInputMapping | null>(jnp<PlatformInputMappingFactory | null>(PlatformInputMappingFactory.getInstance()).getPersistentInputMappingInstance()).getInputMapping()); if (JThrowable.pending !== null) return this;
        return this;
    }
}

