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
// package org.allbinary.business.context.modules.storefront.statistics

@global export class StoreFrontStatisticsData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.context.modules.storefront.statistics.StoreFrontStatisticsData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (StoreFrontStatisticsData.jclinitDone) return;
        const jsaved = JThrowable.take(); StoreFrontStatisticsData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        StoreFrontStatisticsData.jclinitDone = true;
        StoreFrontStatisticsData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: StoreFrontStatisticsData | null = null;
    static get instance(): StoreFrontStatisticsData | null {
        StoreFrontStatisticsData.jclinit();
        return StoreFrontStatisticsData.jv_instance;
    }
    static set instance(value: StoreFrontStatisticsData | null) {
        StoreFrontStatisticsData.jclinit();
        StoreFrontStatisticsData.jv_instance = value;
    }
    static jclinit_instance(): void {
        StoreFrontStatisticsData.jv_instance = new StoreFrontStatisticsData().jinit_StoreFrontStatisticsData_0();
    }
    NAME: string | null = null;

    jfields_StoreFrontStatisticsData(): void {
    this.NAME = "STOREFRONT_STATISTICS_NAME";
    }
    

    static getInstance(): StoreFrontStatisticsData | null {
        return StoreFrontStatisticsData.instance;
    }
    

    jinit_StoreFrontStatisticsData_0(): StoreFrontStatisticsData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_StoreFrontStatisticsData();
        return this;
    }
}

