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
// package org.allbinary.input.motion.gesture.configuration

@global export class MotionGestureConfigurationFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.input.motion.gesture.configuration.MotionGestureConfigurationFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (MotionGestureConfigurationFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); MotionGestureConfigurationFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        MotionGestureConfigurationFactory.jclinitDone = true;
        MotionGestureConfigurationFactory.jclinit_config(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_config: MotionGestureConfiguration | null = null;
    static get config(): MotionGestureConfiguration | null {
        MotionGestureConfigurationFactory.jclinit();
        return MotionGestureConfigurationFactory.jv_config;
    }
    static set config(value: MotionGestureConfiguration | null) {
        MotionGestureConfigurationFactory.jclinit();
        MotionGestureConfigurationFactory.jv_config = value;
    }
    static jclinit_config(): void {
        MotionGestureConfigurationFactory.jv_config = new MotionGestureConfiguration().jinit_MotionGestureConfiguration_0();
    }
    

    jinit_MotionGestureConfigurationFactory_0(): MotionGestureConfigurationFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): MotionGestureConfiguration | null {
        return MotionGestureConfigurationFactory.config;
    }
}

