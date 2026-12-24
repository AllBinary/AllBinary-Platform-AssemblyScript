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
// package org.allbinary.android.input.motion
// import org.allbinary.android.input.motion.event.AnalogControllerConfigurationEvent
// import org.allbinary.android.input.motion.event.AnalogControllerConfigurationEventHandler
// import org.allbinary.logic.math.ScaleFactorFactory

@global export class AnalogControllerConfigurationFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.android.input.motion.AnalogControllerConfigurationFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AnalogControllerConfigurationFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); AnalogControllerConfigurationFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AnalogControllerConfigurationFactory.jclinitDone = true;
        AnalogControllerConfigurationFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AnalogControllerConfigurationFactory | null = null;
    static get instance(): AnalogControllerConfigurationFactory | null {
        AnalogControllerConfigurationFactory.jclinit();
        return AnalogControllerConfigurationFactory.jv_instance;
    }
    static set instance(value: AnalogControllerConfigurationFactory | null) {
        AnalogControllerConfigurationFactory.jclinit();
        AnalogControllerConfigurationFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        AnalogControllerConfigurationFactory.jv_instance = new AnalogControllerConfigurationFactory().jinit_AnalogControllerConfigurationFactory_0();
    }
    SCALE_FACTOR: i32 = 0;
    SCALE_VALUE: i32 = 0;
    available: bool = false;
    analogControllerConfigurationEvent: AnalogControllerConfigurationEvent | null = null;

    jfields_AnalogControllerConfigurationFactory(): void {
    this.SCALE_FACTOR = jnp<ScaleFactorFactory | null>(ScaleFactorFactory.getInstance()).DEFAULT_SCALE_FACTOR;
    this.SCALE_VALUE = jnp<ScaleFactorFactory | null>(ScaleFactorFactory.getInstance()).DEFAULT_SCALE_VALUE;
    this.available = false;
    this.analogControllerConfigurationEvent = new AnalogControllerConfigurationEvent().jinit_AnalogControllerConfigurationEvent_1(this);
    }
    

    static getInstance(): AnalogControllerConfigurationFactory | null {
        return AnalogControllerConfigurationFactory.instance;
    }
    

    jinit_AnalogControllerConfigurationFactory_0(): AnalogControllerConfigurationFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AnalogControllerConfigurationFactory();
        return this;
    }
    

    isAvailable(): bool {
        return this.available;
    }
    

    setAvailable(available: bool): void {
        if (JThrowable.pending !== null) return;
        this.available = available;
        jnp<AnalogControllerConfigurationEventHandler | null>(AnalogControllerConfigurationEventHandler.getInstance()).fireEvent(this.analogControllerConfigurationEvent); if (JThrowable.pending !== null) return;
    }
}

