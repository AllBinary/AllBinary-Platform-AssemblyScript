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
// package org.allbinary.logic.communication.log.config

@global export class LogConfigData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.communication.log.config.LogConfigData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LogConfigData.jclinitDone) return;
        const jsaved = JThrowable.take(); LogConfigData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LogConfigData.jclinitDone = true;
        LogConfigData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LogConfigData | null = null;
    static get instance(): LogConfigData | null {
        LogConfigData.jclinit();
        return LogConfigData.jv_instance;
    }
    static set instance(value: LogConfigData | null) {
        LogConfigData.jclinit();
        LogConfigData.jv_instance = value;
    }
    static jclinit_instance(): void {
        LogConfigData.jv_instance = new LogConfigData().jinit_LogConfigData_0();
    }
    NAME: string | null = null;
    DESCRIPTION: string | null = null;
    FILE: string | null = null;

    jfields_LogConfigData(): void {
    this.NAME = "LOG_CONFIG_NAME";
    this.DESCRIPTION = "LOG_CONFIG_DESCRIPTION";
    this.FILE = "LOG_CONFIG_FILE";
    }
    

    static getInstance(): LogConfigData | null {
        return LogConfigData.instance;
    }
    

    jinit_LogConfigData_0(): LogConfigData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_LogConfigData();
        return this;
    }
}

