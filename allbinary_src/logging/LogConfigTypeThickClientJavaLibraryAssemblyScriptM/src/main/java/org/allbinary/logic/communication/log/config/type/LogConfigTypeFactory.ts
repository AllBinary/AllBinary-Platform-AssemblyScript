/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// package org.allbinary.logic.communication.log.config.type

@global export class LogConfigTypeFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.communication.log.config.type.LogConfigTypeFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LogConfigTypeFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); LogConfigTypeFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LogConfigTypeFactory.jclinitDone = true;
        LogConfigTypeFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LogConfigTypeFactory | null = null;
    static get instance(): LogConfigTypeFactory | null {
        LogConfigTypeFactory.jclinit();
        return LogConfigTypeFactory.jv_instance;
    }
    static set instance(value: LogConfigTypeFactory | null) {
        LogConfigTypeFactory.jclinit();
        LogConfigTypeFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        LogConfigTypeFactory.jv_instance = new LogConfigTypeFactory().jinit_LogConfigTypeFactory_0();
    }
    NO_DESCRIPTION: string | null = null;
    OS: LogConfigType | null = null;
    FACTORYERROR: LogConfigType | null = null;
    FILE: LogConfigType | null = null;
    FILEERROR: LogConfigType | null = null;
    IDLOGGING: LogConfigType | null = null;
    REPLACE: LogConfigType | null = null;
    REPLACE_INFO: LogConfigType | null = null;
    REPLACEERROR: LogConfigType | null = null;

    jfields_LogConfigTypeFactory(): void {
    this.NO_DESCRIPTION = "No Description";
    this.OS = new LogConfigType().jinit_LogConfigType_2("Operating System", this.NO_DESCRIPTION);
    this.FACTORYERROR = new LogConfigType().jinit_LogConfigType_2("Factory Error", this.NO_DESCRIPTION);
    this.FILE = new LogConfigType().jinit_LogConfigType_2("File", this.NO_DESCRIPTION);
    this.FILEERROR = new LogConfigType().jinit_LogConfigType_2("File Error", this.NO_DESCRIPTION);
    this.IDLOGGING = new LogConfigType().jinit_LogConfigType_2("ID Logging", this.NO_DESCRIPTION);
    this.REPLACE = new LogConfigType().jinit_LogConfigType_2("Replace", this.NO_DESCRIPTION);
    this.REPLACE_INFO = new LogConfigType().jinit_LogConfigType_2("Replace Info", this.NO_DESCRIPTION);
    this.REPLACEERROR = new LogConfigType().jinit_LogConfigType_2("Replace Error", this.NO_DESCRIPTION);
    }
    

    static getInstance(): LogConfigTypeFactory | null {
        return LogConfigTypeFactory.instance;
    }
    

    jinit_LogConfigTypeFactory_0(): LogConfigTypeFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_LogConfigTypeFactory();
        LogConfigTypes.LOGGING!.add(this.OS); if (JThrowable.pending !== null) return this;
        LogConfigTypes.LOGGING!.add(this.FACTORYERROR); if (JThrowable.pending !== null) return this;
        return this;
    }
}

