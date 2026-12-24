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
// package org.allbinary.business.context.modules.storefront.statistics.orders

@global export class StoreFrontOrdersStatisticsData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.context.modules.storefront.statistics.orders.StoreFrontOrdersStatisticsData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (StoreFrontOrdersStatisticsData.jclinitDone) return;
        const jsaved = JThrowable.take(); StoreFrontOrdersStatisticsData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        StoreFrontOrdersStatisticsData.jclinitDone = true;
        StoreFrontOrdersStatisticsData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: StoreFrontOrdersStatisticsData | null = null;
    static get instance(): StoreFrontOrdersStatisticsData | null {
        StoreFrontOrdersStatisticsData.jclinit();
        return StoreFrontOrdersStatisticsData.jv_instance;
    }
    static set instance(value: StoreFrontOrdersStatisticsData | null) {
        StoreFrontOrdersStatisticsData.jclinit();
        StoreFrontOrdersStatisticsData.jv_instance = value;
    }
    static jclinit_instance(): void {
        StoreFrontOrdersStatisticsData.jv_instance = new StoreFrontOrdersStatisticsData().jinit_StoreFrontOrdersStatisticsData_0();
    }
    NAME: string | null = null;

    jfields_StoreFrontOrdersStatisticsData(): void {
    this.NAME = "STOREFRONT_ORDERS_STATISTICS_NAME";
    }
    

    static getInstance(): StoreFrontOrdersStatisticsData | null {
        return StoreFrontOrdersStatisticsData.instance;
    }
    

    jinit_StoreFrontOrdersStatisticsData_0(): StoreFrontOrdersStatisticsData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_StoreFrontOrdersStatisticsData();
        return this;
    }
}

