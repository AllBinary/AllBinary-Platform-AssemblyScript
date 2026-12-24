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
// package org.allbinary.input.motion.trackball.action
// import org.allbinary.game.input.PlatformInputMappingFactory
// import org.allbinary.game.input.motion.action.GameKeyCompleteMotionGestureInputEvent
// import org.allbinary.input.motion.gesture.TrackballMotionGestureFactory
// import org.allbinary.logic.NullUtil

@global export class LeftTrackballInputToGameKeyEventAction extends GameKeyCompleteMotionGestureInputEvent {

    jclassName(): string {
        return "org.allbinary.input.motion.trackball.action.LeftTrackballInputToGameKeyEventAction";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LeftTrackballInputToGameKeyEventAction.jclinitDone) return;
        const jsaved = JThrowable.take(); LeftTrackballInputToGameKeyEventAction.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LeftTrackballInputToGameKeyEventAction.jclinitDone = true;
        LeftTrackballInputToGameKeyEventAction.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        LeftTrackballInputToGameKeyEventAction.jclinit();
        return LeftTrackballInputToGameKeyEventAction.jv_instance;
    }
    static set instance(value: Object | null) {
        LeftTrackballInputToGameKeyEventAction.jclinit();
        LeftTrackballInputToGameKeyEventAction.jv_instance = value;
    }
    static jclinit_instance(): void {
        LeftTrackballInputToGameKeyEventAction.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    

    static getInstance(): GameKeyCompleteMotionGestureInputEvent | null {
        if (JThrowable.pending !== null) return null;
        if (LeftTrackballInputToGameKeyEventAction.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new LeftTrackballInputToGameKeyEventAction().jinit_LeftTrackballInputToGameKeyEventAction_0(); if (JThrowable.pending !== null) return null; LeftTrackballInputToGameKeyEventAction.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<GameKeyCompleteMotionGestureInputEvent | null>(LeftTrackballInputToGameKeyEventAction.instance);
    }
    

    jinit_LeftTrackballInputToGameKeyEventAction_0(): LeftTrackballInputToGameKeyEventAction {
        if (JThrowable.pending !== null) return this;
        super.jinit_GameKeyCompleteMotionGestureInputEvent_3("Left Action", jnp<TrackballMotionGestureFactory | null>(TrackballMotionGestureFactory.getInstance()).LEFT, jnp<PersistentInputMapping | null>(jnp<PlatformInputMappingFactory | null>(PlatformInputMappingFactory.getInstance()).getPersistentInputMappingInstance()).getInputMapping()); if (JThrowable.pending !== null) return this;
        return this;
    }
}

