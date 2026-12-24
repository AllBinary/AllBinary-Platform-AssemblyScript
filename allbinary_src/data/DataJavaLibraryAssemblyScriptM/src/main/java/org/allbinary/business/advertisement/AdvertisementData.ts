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
// package org.allbinary.business.advertisement

@global export class AdvertisementData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.advertisement.AdvertisementData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AdvertisementData.jclinitDone) return;
        const jsaved = JThrowable.take(); AdvertisementData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AdvertisementData.jclinitDone = true;
        AdvertisementData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AdvertisementData | null = null;
    static get instance(): AdvertisementData | null {
        AdvertisementData.jclinit();
        return AdvertisementData.jv_instance;
    }
    static set instance(value: AdvertisementData | null) {
        AdvertisementData.jclinit();
        AdvertisementData.jv_instance = value;
    }
    static jclinit_instance(): void {
        AdvertisementData.jv_instance = new AdvertisementData().jinit_AdvertisementData_0();
    }
    NAME: string | null = null;
    DESCRIPTION: string | null = null;

    jfields_AdvertisementData(): void {
    this.NAME = "ADVERTISEMENT_NAME";
    this.DESCRIPTION = "ADVERTISEMENT_DESCRIPTION";
    }
    

    static getInstance(): AdvertisementData | null {
        return AdvertisementData.instance;
    }
    

    jinit_AdvertisementData_0(): AdvertisementData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AdvertisementData();
        return this;
    }
}

