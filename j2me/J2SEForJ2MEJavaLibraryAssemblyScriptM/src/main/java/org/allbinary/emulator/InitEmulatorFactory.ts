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
// package org.allbinary.emulator

@global export class InitEmulatorFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.emulator.InitEmulatorFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (InitEmulatorFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); InitEmulatorFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        InitEmulatorFactory.jclinitDone = true;
        InitEmulatorFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: InitEmulatorFactory | null = null;
    static get instance(): InitEmulatorFactory | null {
        InitEmulatorFactory.jclinit();
        return InitEmulatorFactory.jv_instance;
    }
    static set instance(value: InitEmulatorFactory | null) {
        InitEmulatorFactory.jclinit();
        InitEmulatorFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        InitEmulatorFactory.jv_instance = new InitEmulatorFactory().jinit_InitEmulatorFactory_0();
    }
    initEmulator: bool = false;

    jfields_InitEmulatorFactory(): void {
    this.initEmulator = false;
    }

    jinit_InitEmulatorFactory_0(): InitEmulatorFactory {
        super.jinit_JObject_0();
        this.jfields_InitEmulatorFactory();
        return this;
    }
    

    static getInstance(): InitEmulatorFactory | null {
        return InitEmulatorFactory.instance;
    }
    

    setInitEmulator(initEmulator: bool): void {
        if (JThrowable.pending !== null) return;
        this.initEmulator = initEmulator;
    }
    

    isInitEmulator(): bool {
        return this.initEmulator;
    }
}

