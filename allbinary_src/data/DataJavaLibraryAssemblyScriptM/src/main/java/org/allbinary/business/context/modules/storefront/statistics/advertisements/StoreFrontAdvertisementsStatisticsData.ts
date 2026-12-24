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
// package org.allbinary.business.context.modules.storefront.statistics.advertisements

@global export class StoreFrontAdvertisementsStatisticsData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.context.modules.storefront.statistics.advertisements.StoreFrontAdvertisementsStatisticsData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (StoreFrontAdvertisementsStatisticsData.jclinitDone) return;
        const jsaved = JThrowable.take(); StoreFrontAdvertisementsStatisticsData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        StoreFrontAdvertisementsStatisticsData.jclinitDone = true;
        StoreFrontAdvertisementsStatisticsData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: StoreFrontAdvertisementsStatisticsData | null = null;
    static get instance(): StoreFrontAdvertisementsStatisticsData | null {
        StoreFrontAdvertisementsStatisticsData.jclinit();
        return StoreFrontAdvertisementsStatisticsData.jv_instance;
    }
    static set instance(value: StoreFrontAdvertisementsStatisticsData | null) {
        StoreFrontAdvertisementsStatisticsData.jclinit();
        StoreFrontAdvertisementsStatisticsData.jv_instance = value;
    }
    static jclinit_instance(): void {
        StoreFrontAdvertisementsStatisticsData.jv_instance = new StoreFrontAdvertisementsStatisticsData().jinit_StoreFrontAdvertisementsStatisticsData_0();
    }
    NAME: string | null = null;

    jfields_StoreFrontAdvertisementsStatisticsData(): void {
    this.NAME = "STOREFRONT_ADVERTISEMENTS_STATISTICS_NAME";
    }
    

    static getInstance(): StoreFrontAdvertisementsStatisticsData | null {
        return StoreFrontAdvertisementsStatisticsData.instance;
    }
    

    jinit_StoreFrontAdvertisementsStatisticsData_0(): StoreFrontAdvertisementsStatisticsData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_StoreFrontAdvertisementsStatisticsData();
        return this;
    }
}

