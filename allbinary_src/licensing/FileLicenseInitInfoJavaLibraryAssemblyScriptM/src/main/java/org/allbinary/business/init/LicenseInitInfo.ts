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
// package org.allbinary.business.init
// import org.allbinary.debug.DebugFactory
// import org.allbinary.debug.NoDebug
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class LicenseInitInfo extends JObject {

    jclassName(): string {
        return "org.allbinary.business.init.LicenseInitInfo";
    }
    id: string | null = null;
    serverVector: BasicArrayList | null = null;

    jfields_LicenseInitInfo(): void {
    this.id = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    this.serverVector = new BasicArrayListD().jinit_BasicArrayListD_0();
    }
    

    jinit_LicenseInitInfo_0(): LicenseInitInfo {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_LicenseInitInfo();
        return this;
    }
    

    getLicenseId(): string | null {
        return this.id;
    }
    

    getServer(index: i32): string | null {
        return changetype<string | null>(JArrays.get(this.serverVector!.objectArray, index));
    }
    

    getNumberOfServers(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.serverVector!.size();
    }
    

    setLicenseId(value: string | null): void {
        if (JThrowable.pending !== null) return;
        this.id = value;
    }
    

    clearServers(): void {
        if (JThrowable.pending !== null) return;
        { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return; this.serverVector = jt; }; if (JThrowable.pending !== null) return;
    }
    

    setServer(value: string | null, index: i32): void {
        if (JThrowable.pending !== null) return;
        this.serverVector!.addAt(index, value); if (JThrowable.pending !== null) return;
    }
    

    addServer(value: string | null): void {
        if (JThrowable.pending !== null) return;
        this.serverVector!.add(value); if (JThrowable.pending !== null) return;
    }
    

    getServerList(): BasicArrayList | null {
        return this.serverVector;
    }
    

    setServerList(servers: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        if (DebugFactory.getInstance() == NoDebug.getInstance()) { if (JThrowable.pending !== null) return;
            this.serverVector = servers;
        } if (JThrowable.pending !== null) return;
    }
}

