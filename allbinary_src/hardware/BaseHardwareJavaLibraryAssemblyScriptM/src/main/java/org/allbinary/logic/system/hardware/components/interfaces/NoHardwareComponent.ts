/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.logic.system.hardware.components.interfaces
// import org.allbinary.logic.string.StringUtil

@global export class NoHardwareComponent extends JObject implements HardwareComponentInterface {

    jclassName(): string {
        return "org.allbinary.logic.system.hardware.components.interfaces.NoHardwareComponent";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NoHardwareComponent.jclinitDone) return;
        const jsaved = JThrowable.take(); NoHardwareComponent.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NoHardwareComponent.jclinitDone = true;
        NoHardwareComponent.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: NoHardwareComponent | null = null;
    static get instance(): NoHardwareComponent | null {
        NoHardwareComponent.jclinit();
        return NoHardwareComponent.jv_instance;
    }
    static set instance(value: NoHardwareComponent | null) {
        NoHardwareComponent.jclinit();
        NoHardwareComponent.jv_instance = value;
    }
    static jclinit_instance(): void {
        NoHardwareComponent.jv_instance = new NoHardwareComponent().jinit_NoHardwareComponent_0();
    }

    jinit_NoHardwareComponent_0(): NoHardwareComponent {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): NoHardwareComponent | null {
        return NoHardwareComponent.instance;
    }
    

    compareTo_1_HardwareComponentInterface(componentInterface: HardwareComponentInterface | null): bool {
        if (changetype<Object | null>(this) == changetype<Object | null>(componentInterface)) {
            return true;
        }
        return false;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp<StringUtil | null>(StringUtil.getInstance()).NULL_STRING;
    }
}

