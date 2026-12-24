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
// package org.allbinary.business.advertisement.area

@global export class AdvertisementAreaData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.advertisement.area.AdvertisementAreaData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AdvertisementAreaData.jclinitDone) return;
        const jsaved = JThrowable.take(); AdvertisementAreaData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AdvertisementAreaData.jclinitDone = true;
        AdvertisementAreaData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AdvertisementAreaData | null = null;
    static get instance(): AdvertisementAreaData | null {
        AdvertisementAreaData.jclinit();
        return AdvertisementAreaData.jv_instance;
    }
    static set instance(value: AdvertisementAreaData | null) {
        AdvertisementAreaData.jclinit();
        AdvertisementAreaData.jv_instance = value;
    }
    static jclinit_instance(): void {
        AdvertisementAreaData.jv_instance = new AdvertisementAreaData().jinit_AdvertisementAreaData_0();
    }
    NAME: string | null = null;
    DESCRIPTION: string | null = null;
    CONSTRAINTS: string | null = null;

    jfields_AdvertisementAreaData(): void {
    this.NAME = "ADVERTISEMENT_NAME";
    this.DESCRIPTION = "ADVERTISEMENT_DESCRIPTION";
    this.CONSTRAINTS = "ADVERTISEMENT_CONSTRAINTS";
    }
    

    static getInstance(): AdvertisementAreaData | null {
        return AdvertisementAreaData.instance;
    }
    

    jinit_AdvertisementAreaData_0(): AdvertisementAreaData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AdvertisementAreaData();
        return this;
    }
}

