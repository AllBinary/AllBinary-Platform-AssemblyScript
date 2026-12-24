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

@global export class TouchButtonStrafeRightResource extends TouchButtonResource {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchButtonStrafeRightResource";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchButtonStrafeRightResource.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchButtonStrafeRightResource.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchButtonStrafeRightResource.jclinitDone = true;
        TouchButtonStrafeRightResource.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TouchButtonResource | null = null;
    static get instance(): TouchButtonResource | null {
        TouchButtonStrafeRightResource.jclinit();
        return TouchButtonStrafeRightResource.jv_instance;
    }
    static set instance(value: TouchButtonResource | null) {
        TouchButtonStrafeRightResource.jclinit();
        TouchButtonStrafeRightResource.jv_instance = value;
    }
    static jclinit_instance(): void {
        TouchButtonStrafeRightResource.jv_instance = new TouchButtonStrafeRightResource().jinit_TouchButtonStrafeRightResource_0();
    }
    

    static getInstance(): TouchButtonResource | null {
        return TouchButtonStrafeRightResource.instance;
    }
    

    jinit_TouchButtonStrafeRightResource_0(): TouchButtonStrafeRightResource {
        if (JThrowable.pending !== null) return this;
        super.jinit_TouchButtonResource_2("/touch_button_strafe_right_arrow_64_by_64.png", "/touch_button_strafe_right_arrow_hint_64_by_64.png");
        return this;
    }
}

