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

@global export class UpTrackballInputToGameKeyEventAction extends GameKeyCompleteMotionGestureInputEvent {

    jclassName(): string {
        return "org.allbinary.input.motion.trackball.action.UpTrackballInputToGameKeyEventAction";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (UpTrackballInputToGameKeyEventAction.jclinitDone) return;
        const jsaved = JThrowable.take(); UpTrackballInputToGameKeyEventAction.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        UpTrackballInputToGameKeyEventAction.jclinitDone = true;
        UpTrackballInputToGameKeyEventAction.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        UpTrackballInputToGameKeyEventAction.jclinit();
        return UpTrackballInputToGameKeyEventAction.jv_instance;
    }
    static set instance(value: Object | null) {
        UpTrackballInputToGameKeyEventAction.jclinit();
        UpTrackballInputToGameKeyEventAction.jv_instance = value;
    }
    static jclinit_instance(): void {
        UpTrackballInputToGameKeyEventAction.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    

    static getInstance(): GameKeyCompleteMotionGestureInputEvent | null {
        if (JThrowable.pending !== null) return null;
        if (UpTrackballInputToGameKeyEventAction.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new UpTrackballInputToGameKeyEventAction().jinit_UpTrackballInputToGameKeyEventAction_0(); if (JThrowable.pending !== null) return null; UpTrackballInputToGameKeyEventAction.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<GameKeyCompleteMotionGestureInputEvent | null>(UpTrackballInputToGameKeyEventAction.instance);
    }
    

    jinit_UpTrackballInputToGameKeyEventAction_0(): UpTrackballInputToGameKeyEventAction {
        if (JThrowable.pending !== null) return this;
        super.jinit_GameKeyCompleteMotionGestureInputEvent_3("Up Action", jnp<TrackballMotionGestureFactory | null>(TrackballMotionGestureFactory.getInstance()).UP, jnp<PersistentInputMapping | null>(jnp<PlatformInputMappingFactory | null>(PlatformInputMappingFactory.getInstance()).getPersistentInputMappingInstance()).getInputMapping()); if (JThrowable.pending !== null) return this;
        return this;
    }
}

