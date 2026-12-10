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
// package org.allbinary.logic.io

@global export class AbIOSystem extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.io.AbIOSystem";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AbIOSystem.jclinitDone) return;
        AbIOSystem.jclinitDone = true;
        AbIOSystem.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AbIOSystem | null = null;
    static get instance(): AbIOSystem | null {
        AbIOSystem.jclinit();
        return AbIOSystem.jv_instance;
    }
    static set instance(value: AbIOSystem | null) {
        AbIOSystem.jclinit();
        AbIOSystem.jv_instance = value;
    }
    static jclinit_instance(): void {
        AbIOSystem.jv_instance = new AbIOSystem().jinit_AbIOSystem_0();
    }
    type: string | null = null;

    jfields_AbIOSystem(): void {
    this.type = "java.io";
    }

    jinit_AbIOSystem_0(): AbIOSystem {
        super.jinit_JObject_0();
        this.jfields_AbIOSystem();
        return this;
    }
    

    static getInstance(): AbIOSystem | null {
        return AbIOSystem.instance;
    }
    

    getType(): string | null {
        return this.type;
    }
    

    isType(type: string | null): bool {
        if (JString.compareTo1(this.type, type) == 0) {
            return true;
        } else {
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
}

