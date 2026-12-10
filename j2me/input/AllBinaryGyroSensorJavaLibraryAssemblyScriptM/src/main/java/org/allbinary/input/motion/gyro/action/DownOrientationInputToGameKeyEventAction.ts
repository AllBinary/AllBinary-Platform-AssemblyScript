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

@global export class DownOrientationInputToGameKeyEventAction extends GameKeyCompleteMotionGestureInputEvent {

    jclassName(): string {
        return "org.allbinary.input.motion.gyro.action.DownOrientationInputToGameKeyEventAction";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DownOrientationInputToGameKeyEventAction.jclinitDone) return;
        DownOrientationInputToGameKeyEventAction.jclinitDone = true;
        DownOrientationInputToGameKeyEventAction.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        DownOrientationInputToGameKeyEventAction.jclinit();
        return DownOrientationInputToGameKeyEventAction.jv_instance;
    }
    static set instance(value: Object | null) {
        DownOrientationInputToGameKeyEventAction.jclinit();
        DownOrientationInputToGameKeyEventAction.jv_instance = value;
    }
    static jclinit_instance(): void {
        DownOrientationInputToGameKeyEventAction.jv_instance = NullUtil.getInstance()!.NULL_OBJECT;
    }
    

    static getInstance(): GameKeyCompleteMotionGestureInputEvent | null {
        if (DownOrientationInputToGameKeyEventAction.instance == changetype<Object | null>(NullUtil.getInstance()!.NULL_OBJECT)) {
            DownOrientationInputToGameKeyEventAction.instance = new DownOrientationInputToGameKeyEventAction().jinit_DownOrientationInputToGameKeyEventAction_0(); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<GameKeyCompleteMotionGestureInputEvent | null>(DownOrientationInputToGameKeyEventAction.instance);
    }
    

    jinit_DownOrientationInputToGameKeyEventAction_0(): DownOrientationInputToGameKeyEventAction {
        super.jinit_GameKeyCompleteMotionGestureInputEvent_3("Down Action", OrientationMotionGestureFactory.getInstance()!.DOWN, PlatformInputMappingFactory.getInstance()!.getPersistentInputMappingInstance()!.getInputMapping());
        return this;
    }
}

