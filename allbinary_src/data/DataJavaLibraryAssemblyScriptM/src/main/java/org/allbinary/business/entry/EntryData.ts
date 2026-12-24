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
// package org.allbinary.business.entry

@global export class EntryData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.entry.EntryData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (EntryData.jclinitDone) return;
        const jsaved = JThrowable.take(); EntryData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        EntryData.jclinitDone = true;
        EntryData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: EntryData | null = null;
    static get instance(): EntryData | null {
        EntryData.jclinit();
        return EntryData.jv_instance;
    }
    static set instance(value: EntryData | null) {
        EntryData.jclinit();
        EntryData.jv_instance = value;
    }
    static jclinit_instance(): void {
        EntryData.jv_instance = new EntryData().jinit_EntryData_0();
    }
    ID: string | null = null;
    ENCRYPTION: string | null = null;
    TIMECREATED: string | null = null;
    LASTMODIFIED: string | null = null;
    DEFAULT: string | null = null;
    SPECIAL: string | null = null;
    ENABLE: string | null = null;
    YES: string | null = null;
    NO: string | null = null;

    jfields_EntryData(): void {
    this.ID = "ENTRY_ID";
    this.ENCRYPTION = "ENTRY_ENCRYPTION";
    this.TIMECREATED = "ENTRY_TIMECREATED";
    this.LASTMODIFIED = "ENTRY_LASTMODIFIED";
    this.DEFAULT = "ENTRY_DEFAULT";
    this.SPECIAL = "ENTRY_SPECIAL";
    this.ENABLE = "ENTRY_ENABLE";
    this.YES = "Yes";
    this.NO = "No";
    }
    

    static getInstance(): EntryData | null {
        return EntryData.instance;
    }
    

    jinit_EntryData_0(): EntryData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_EntryData();
        return this;
    }
}

