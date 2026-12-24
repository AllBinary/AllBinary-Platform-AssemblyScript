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
// package org.allbinary.input.motion.gyro.action
// import org.allbinary.game.input.PlatformInputMappingFactory
// import org.allbinary.game.input.motion.action.GameKeyCompleteMotionGestureInputEvent
// import org.allbinary.input.gyro.OrientationMotionGestureFactory
// import org.allbinary.logic.NullUtil

@global export class RollRightOrientationInputToGameKeyEventAction extends GameKeyCompleteMotionGestureInputEvent {

    jclassName(): string {
        return "org.allbinary.input.motion.gyro.action.RollRightOrientationInputToGameKeyEventAction";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RollRightOrientationInputToGameKeyEventAction.jclinitDone) return;
        const jsaved = JThrowable.take(); RollRightOrientationInputToGameKeyEventAction.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RollRightOrientationInputToGameKeyEventAction.jclinitDone = true;
        RollRightOrientationInputToGameKeyEventAction.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        RollRightOrientationInputToGameKeyEventAction.jclinit();
        return RollRightOrientationInputToGameKeyEventAction.jv_instance;
    }
    static set instance(value: Object | null) {
        RollRightOrientationInputToGameKeyEventAction.jclinit();
        RollRightOrientationInputToGameKeyEventAction.jv_instance = value;
    }
    static jclinit_instance(): void {
        RollRightOrientationInputToGameKeyEventAction.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    

    static getInstance(): GameKeyCompleteMotionGestureInputEvent | null {
        if (JThrowable.pending !== null) return null;
        if (RollRightOrientationInputToGameKeyEventAction.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new RollRightOrientationInputToGameKeyEventAction().jinit_RollRightOrientationInputToGameKeyEventAction_0(); if (JThrowable.pending !== null) return null; RollRightOrientationInputToGameKeyEventAction.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<GameKeyCompleteMotionGestureInputEvent | null>(RollRightOrientationInputToGameKeyEventAction.instance);
    }
    

    jinit_RollRightOrientationInputToGameKeyEventAction_0(): RollRightOrientationInputToGameKeyEventAction {
        if (JThrowable.pending !== null) return this;
        super.jinit_GameKeyCompleteMotionGestureInputEvent_3("Roll Right Action", jnp<OrientationMotionGestureFactory | null>(OrientationMotionGestureFactory.getInstance()).ROLL_RIGHT, jnp<PersistentInputMapping | null>(jnp<PlatformInputMappingFactory | null>(PlatformInputMappingFactory.getInstance()).getPersistentInputMappingInstance()).getInputMapping()); if (JThrowable.pending !== null) return this;
        return this;
    }
}

