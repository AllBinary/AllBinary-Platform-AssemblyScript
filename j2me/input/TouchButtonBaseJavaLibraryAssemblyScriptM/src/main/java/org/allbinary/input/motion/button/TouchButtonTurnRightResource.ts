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

@global export class TouchButtonTurnRightResource extends TouchButtonResource {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchButtonTurnRightResource";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchButtonTurnRightResource.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchButtonTurnRightResource.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchButtonTurnRightResource.jclinitDone = true;
        TouchButtonTurnRightResource.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TouchButtonResource | null = null;
    static get instance(): TouchButtonResource | null {
        TouchButtonTurnRightResource.jclinit();
        return TouchButtonTurnRightResource.jv_instance;
    }
    static set instance(value: TouchButtonResource | null) {
        TouchButtonTurnRightResource.jclinit();
        TouchButtonTurnRightResource.jv_instance = value;
    }
    static jclinit_instance(): void {
        TouchButtonTurnRightResource.jv_instance = new TouchButtonTurnRightResource().jinit_TouchButtonTurnRightResource_0();
    }
    

    static getInstance(): TouchButtonResource | null {
        return TouchButtonTurnRightResource.instance;
    }
    

    jinit_TouchButtonTurnRightResource_0(): TouchButtonTurnRightResource {
        if (JThrowable.pending !== null) return this;
        super.jinit_TouchButtonResource_2("/touch_button_turn_right_arrow_64_by_64.png", "/touch_button_turn_right_arrow_hint_64_by_64.png");
        return this;
    }
}

