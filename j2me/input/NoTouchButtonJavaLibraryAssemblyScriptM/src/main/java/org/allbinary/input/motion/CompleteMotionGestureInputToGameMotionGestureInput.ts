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
// package org.allbinary.input.motion
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.string.CommonStrings

@global export class CompleteMotionGestureInputToGameMotionGestureInput extends JObject {

    jclassName(): string {
        return "org.allbinary.input.motion.CompleteMotionGestureInputToGameMotionGestureInput";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CompleteMotionGestureInputToGameMotionGestureInput.jclinitDone) return;
        CompleteMotionGestureInputToGameMotionGestureInput.jclinitDone = true;
        CompleteMotionGestureInputToGameMotionGestureInput.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: CompleteMotionGestureInputToGameMotionGestureInput | null = null;
    static get instance(): CompleteMotionGestureInputToGameMotionGestureInput | null {
        CompleteMotionGestureInputToGameMotionGestureInput.jclinit();
        return CompleteMotionGestureInputToGameMotionGestureInput.jv_instance;
    }
    static set instance(value: CompleteMotionGestureInputToGameMotionGestureInput | null) {
        CompleteMotionGestureInputToGameMotionGestureInput.jclinit();
        CompleteMotionGestureInputToGameMotionGestureInput.jv_instance = value;
    }
    static jclinit_instance(): void {
        CompleteMotionGestureInputToGameMotionGestureInput.jv_instance = new CompleteMotionGestureInputToGameMotionGestureInput().jinit_CompleteMotionGestureInputToGameMotionGestureInput_0();
    }
    commonStrings: CommonStrings | null = null;

    jfields_CompleteMotionGestureInputToGameMotionGestureInput(): void {
    this.commonStrings = CommonStrings.getInstance();
    }

    jinit_CompleteMotionGestureInputToGameMotionGestureInput_0(): CompleteMotionGestureInputToGameMotionGestureInput {
        super.jinit_JObject_0();
        this.jfields_CompleteMotionGestureInputToGameMotionGestureInput();
        return this;
    }
    

    static getInstance(): CompleteMotionGestureInputToGameMotionGestureInput | null {
        return CompleteMotionGestureInputToGameMotionGestureInput.instance;
    }
    

    init(): void {
        PreLogUtil.put("No Touch Button = No Compound Motion Gestures", this, this.commonStrings!.INIT); if (JThrowable.pending !== null) return;
    }
}

