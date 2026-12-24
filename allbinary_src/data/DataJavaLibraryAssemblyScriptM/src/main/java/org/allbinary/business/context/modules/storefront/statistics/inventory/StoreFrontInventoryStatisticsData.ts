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
// package org.allbinary.business.context.modules.storefront.statistics.inventory

@global export class StoreFrontInventoryStatisticsData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.context.modules.storefront.statistics.inventory.StoreFrontInventoryStatisticsData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (StoreFrontInventoryStatisticsData.jclinitDone) return;
        const jsaved = JThrowable.take(); StoreFrontInventoryStatisticsData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        StoreFrontInventoryStatisticsData.jclinitDone = true;
        StoreFrontInventoryStatisticsData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: StoreFrontInventoryStatisticsData | null = null;
    static get instance(): StoreFrontInventoryStatisticsData | null {
        StoreFrontInventoryStatisticsData.jclinit();
        return StoreFrontInventoryStatisticsData.jv_instance;
    }
    static set instance(value: StoreFrontInventoryStatisticsData | null) {
        StoreFrontInventoryStatisticsData.jclinit();
        StoreFrontInventoryStatisticsData.jv_instance = value;
    }
    static jclinit_instance(): void {
        StoreFrontInventoryStatisticsData.jv_instance = new StoreFrontInventoryStatisticsData().jinit_StoreFrontInventoryStatisticsData_0();
    }
    NAME: string | null = null;
    NUMBEROFITEMS: string | null = null;
    TOTALVALUE: string | null = null;

    jfields_StoreFrontInventoryStatisticsData(): void {
    this.NAME = "STOREFRONT_INVENTORY_STATISTICS_NAME";
    this.NUMBEROFITEMS = "STOREFRONT_INVENTORY_STATISTICS_NUMBER_OF_ITEMS";
    this.TOTALVALUE = "STOREFRONT_INVENTORY_STATISTICS_TOTAL_VALUE";
    }
    

    static getInstance(): StoreFrontInventoryStatisticsData | null {
        return StoreFrontInventoryStatisticsData.instance;
    }
    

    jinit_StoreFrontInventoryStatisticsData_0(): StoreFrontInventoryStatisticsData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_StoreFrontInventoryStatisticsData();
        return this;
    }
}

