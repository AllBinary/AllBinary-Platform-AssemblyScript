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
// package org.allbinary.business.advertisement.campaign

@global export class AdvertisementCampaignData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.advertisement.campaign.AdvertisementCampaignData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AdvertisementCampaignData.jclinitDone) return;
        const jsaved = JThrowable.take(); AdvertisementCampaignData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AdvertisementCampaignData.jclinitDone = true;
        AdvertisementCampaignData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AdvertisementCampaignData | null = null;
    static get instance(): AdvertisementCampaignData | null {
        AdvertisementCampaignData.jclinit();
        return AdvertisementCampaignData.jv_instance;
    }
    static set instance(value: AdvertisementCampaignData | null) {
        AdvertisementCampaignData.jclinit();
        AdvertisementCampaignData.jv_instance = value;
    }
    static jclinit_instance(): void {
        AdvertisementCampaignData.jv_instance = new AdvertisementCampaignData().jinit_AdvertisementCampaignData_0();
    }
    NAME: string | null = null;
    DESCRIPTION: string | null = null;
    CONFIG: string | null = null;

    jfields_AdvertisementCampaignData(): void {
    this.NAME = "ADVERTISEMENTCAMPAIGN_NAME";
    this.DESCRIPTION = "ADVERTISEMENTCAMPAIGN_DESCRIPTION";
    this.CONFIG = "ADVERTISEMENTCAMPAIGN_CONFIG";
    }
    

    static getInstance(): AdvertisementCampaignData | null {
        return AdvertisementCampaignData.instance;
    }
    

    jinit_AdvertisementCampaignData_0(): AdvertisementCampaignData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AdvertisementCampaignData();
        return this;
    }
}

