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

@global export class TouchButtonTurnLeftResource extends TouchButtonResource {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchButtonTurnLeftResource";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchButtonTurnLeftResource.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchButtonTurnLeftResource.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchButtonTurnLeftResource.jclinitDone = true;
        TouchButtonTurnLeftResource.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TouchButtonResource | null = null;
    static get instance(): TouchButtonResource | null {
        TouchButtonTurnLeftResource.jclinit();
        return TouchButtonTurnLeftResource.jv_instance;
    }
    static set instance(value: TouchButtonResource | null) {
        TouchButtonTurnLeftResource.jclinit();
        TouchButtonTurnLeftResource.jv_instance = value;
    }
    static jclinit_instance(): void {
        TouchButtonTurnLeftResource.jv_instance = new TouchButtonTurnLeftResource().jinit_TouchButtonTurnLeftResource_0();
    }
    

    static getInstance(): TouchButtonResource | null {
        return TouchButtonTurnLeftResource.instance;
    }
    

    jinit_TouchButtonTurnLeftResource_0(): TouchButtonTurnLeftResource {
        if (JThrowable.pending !== null) return this;
        super.jinit_TouchButtonResource_2("/touch_button_turn_left_arrow_64_by_64.png", "/touch_button_turn_left_arrow_hint_64_by_64.png");
        return this;
    }
}

