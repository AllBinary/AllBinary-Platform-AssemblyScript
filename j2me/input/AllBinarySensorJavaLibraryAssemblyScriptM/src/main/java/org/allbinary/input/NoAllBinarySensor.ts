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
// package org.allbinary.input

@global export class NoAllBinarySensor extends AllBinarySensor {

    jclassName(): string {
        return "org.allbinary.input.NoAllBinarySensor";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NoAllBinarySensor.jclinitDone) return;
        const jsaved = JThrowable.take(); NoAllBinarySensor.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NoAllBinarySensor.jclinitDone = true;
        NoAllBinarySensor.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: NoAllBinarySensor | null = null;
    static get instance(): NoAllBinarySensor | null {
        NoAllBinarySensor.jclinit();
        return NoAllBinarySensor.jv_instance;
    }
    static set instance(value: NoAllBinarySensor | null) {
        NoAllBinarySensor.jclinit();
        NoAllBinarySensor.jv_instance = value;
    }
    static jclinit_instance(): void {
        NoAllBinarySensor.jv_instance = new NoAllBinarySensor().jinit_NoAllBinarySensor_0();
    }
    

    static getInstance(): NoAllBinarySensor | null {
        return NoAllBinarySensor.instance;
    }
    

    jinit_NoAllBinarySensor_0(): NoAllBinarySensor {
        if (JThrowable.pending !== null) return this;
        super.jinit_AllBinarySensor_0();
        return this;
    }
}

