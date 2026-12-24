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
// package org.allbinary.logic.communication.log.config.type
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class LogConfigType extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.communication.log.config.type.LogConfigType";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LogConfigType.jclinitDone) return;
        const jsaved = JThrowable.take(); LogConfigType.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LogConfigType.jclinitDone = true;
        LogConfigType.jclinit_availableLogConfigTypes(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_availableLogConfigTypes: BasicArrayList | null = null;
    static get availableLogConfigTypes(): BasicArrayList | null {
        LogConfigType.jclinit();
        return LogConfigType.jv_availableLogConfigTypes;
    }
    static set availableLogConfigTypes(value: BasicArrayList | null) {
        LogConfigType.jclinit();
        LogConfigType.jv_availableLogConfigTypes = value;
    }
    static jclinit_availableLogConfigTypes(): void {
        LogConfigType.jv_availableLogConfigTypes = new BasicArrayListD().jinit_BasicArrayListD_0();
    }
    logUtil: LogUtil | null = null;
    name: string | null = null;
    description: string | null = null;

    jfields_LogConfigType(): void {
    this.logUtil = LogUtil.getInstance();
    
    
    }
    

    jinit_LogConfigType_2(name: string | null, description: string | null): LogConfigType {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_LogConfigType();
        this.name = name;
        this.description = description;
        LogConfigType.availableLogConfigTypes!.add(this); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getName(): string | null {
        return this.name;
    }
    

    getDescription(): string | null {
        return this.description;
    }
    

    setName(value: string | null): void {
        if (JThrowable.pending !== null) return;
        this.name = value;
    }
    

    setDescription(value: string | null): void {
        if (JThrowable.pending !== null) return;
        this.description = value;
    }
}

