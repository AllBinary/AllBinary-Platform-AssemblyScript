/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// package org.allbinary.game.layer
// import org.allbinary.game.identification.GroupCommonFactory
// import org.allbinary.util.BasicArrayList
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.direction.DirectionFactory
// import org.allbinary.game.GameInfo
// import org.allbinary.game.combat.weapon.WeaponProperties
// import org.allbinary.game.identification.BasicGroupFactory
// import org.allbinary.game.part.PartInterface
// import org.allbinary.game.part.weapon.BasicWeaponPart
// import org.allbinary.logic.StdUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.racetrack.BaseRaceTrackGeographicMap
// import org.allbinary.util.ABHashtable

@global export class RTSLayerUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.RTSLayerUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RTSLayerUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); RTSLayerUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RTSLayerUtil.jclinitDone = true;
        RTSLayerUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: RTSLayerUtil | null = null;
    static get instance(): RTSLayerUtil | null {
        RTSLayerUtil.jclinit();
        return RTSLayerUtil.jv_instance;
    }
    static set instance(value: RTSLayerUtil | null) {
        RTSLayerUtil.jclinit();
        RTSLayerUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        RTSLayerUtil.jv_instance = new RTSLayerUtil().jinit_RTSLayerUtil_0();
    }
    logUtil: LogUtil | null = null;
    groupCommonFactory: GroupCommonFactory | null = null;
    MAX_RELOAD_TIME: i64 = 0;

    jfields_RTSLayerUtil(): void {
    this.logUtil = LogUtil.getInstance();
    this.groupCommonFactory = GroupCommonFactory.getInstance();
    this.MAX_RELOAD_TIME = (<i64>(JInteger.MAX_VALUE)) / (<i64>100000);
    }

    jinit_RTSLayerUtil_0(): RTSLayerUtil {
        super.jinit_JObject_0();
        this.jfields_RTSLayerUtil();
        return this;
    }
    

    static getInstance(): RTSLayerUtil | null {
        return RTSLayerUtil.instance;
    }
    

    createWeaponProperties(weaponProperties: WeaponProperties | null, currentLevel: i32, lastLevel: i32): WeaponProperties | null {
        if (JThrowable.pending !== null) return null;
        let reloadTime: i64 = weaponProperties!.getReloadTime(); if (JThrowable.pending !== null) return null;
        if (lastLevel > currentLevel) {
            reloadTime = reloadTime + (<i64>50);
        } else if (lastLevel < currentLevel) {
            reloadTime = reloadTime - (<i64>50);
        }
        let newWeaponProperties: WeaponProperties | null = new WeaponProperties().jinit_WeaponProperties_5(reloadTime, weaponProperties!.getTargetingTime(), jnp<BasicDecimal | null>(weaponProperties!.getSpeed()).getUnscaled(), jidiv(<i32>(weaponProperties!.getDamage()), <i32>(lastLevel)) * currentLevel, weaponProperties!.getDissipation()); if (JThrowable.pending !== null) return null;
        return newWeaponProperties;
    }
    

    downgrade(rtsLayer: RTSLayer | null): void {
        if (JThrowable.pending !== null) return;
        rtsLayer!.setLevel(rtsLayer!.getLevel() - 1); if (JThrowable.pending !== null) return;
        let partInterfaceArray: StaticArray<PartInterface | null> | null = rtsLayer!.getPartInterfaceArray(); if (JThrowable.pending !== null) return;
        let size: i32 = partInterfaceArray!.length;
        let partInterface: BasicWeaponPart | null = null;
        for (let index: i32 = size; --index >= 0; ) {
            partInterface = changetype<BasicWeaponPart | null>(JArrays.get(partInterfaceArray, index)); if (JThrowable.pending !== null) return;
            partInterface!.setWeaponProperties(this.createWeaponProperties(partInterface!.getWeaponProperties(), rtsLayer!.getLevel(), rtsLayer!.getLevel() + 1)); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        rtsLayer!.select(); if (JThrowable.pending !== null) return;
    }
    

    upgrade(rtsLayer: RTSLayer | null): void {
        if (JThrowable.pending !== null) return;
        rtsLayer!.setLevel(rtsLayer!.getLevel() + 1); if (JThrowable.pending !== null) return;
        let partInterfaceArray: StaticArray<PartInterface | null> | null = rtsLayer!.getPartInterfaceArray(); if (JThrowable.pending !== null) return;
        let size: i32 = partInterfaceArray!.length;
        let partInterface: BasicWeaponPart | null = null;
        for (let index: i32 = size; --index >= 0; ) {
            partInterface = changetype<BasicWeaponPart | null>(JArrays.get(partInterfaceArray, index)); if (JThrowable.pending !== null) return;
            partInterface!.setWeaponProperties(this.createWeaponProperties(partInterface!.getWeaponProperties(), rtsLayer!.getLevel(), rtsLayer!.getLevel() - 1)); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        rtsLayer!.select(); if (JThrowable.pending !== null) return;
    }
    

    getCostExponential(cost: i64): i64 {
        return (jldiv(<i64>((cost * cost * cost)), <i64>((cost * (<i64>1000)))));
    }
    

    getWeaponPropertiesCost(weaponProperties: WeaponProperties | null): i32 {
        if (JThrowable.pending !== null) return 0;
        let cost: i64 = ((<i64>(weaponProperties!.getDamage() + weaponProperties!.getRange())) + ((jldiv(<i64>(this.MAX_RELOAD_TIME), <i64>(weaponProperties!.getReloadTime()))) >> 1)); if (JThrowable.pending !== null) return 0;
        { const jt = this.getCostExponential(cost); if (JThrowable.pending !== null) return 0; cost = jt; }; if (JThrowable.pending !== null) return 0;
        return (<i32>(cost));
    }
    

    getCost(rtsLayer: RTSLayer | null): i32 {
        if (JThrowable.pending !== null) return 0;
        let total: i32 = 0;
        let partInterfaceArray: StaticArray<PartInterface | null> | null = rtsLayer!.getPartInterfaceArray(); if (JThrowable.pending !== null) return 0;
        let size: i32 = partInterfaceArray!.length;
        let partInterface: BasicWeaponPart | null = null;
        let weaponProperties: WeaponProperties | null = null;
        for (let index: i32 = size - 1; index >= 0; index--) {
            partInterface = changetype<BasicWeaponPart | null>(JArrays.get(partInterfaceArray, index)); if (JThrowable.pending !== null) return 0;
            { const jt = partInterface!.getWeaponProperties(); if (JThrowable.pending !== null) return 0; weaponProperties = jt; }; if (JThrowable.pending !== null) return 0;
            { const jt = this.getWeaponPropertiesCost(weaponProperties); if (JThrowable.pending !== null) return 0; total += jt; }; if (JThrowable.pending !== null) return 0;
        } if (JThrowable.pending !== null) return 0;
        return total;
    }
    

    getDowngradeCost(rtsLayer: RTSLayer | null): i32 {
        if (JThrowable.pending !== null) return 0;
        let partInterfaceArray: StaticArray<PartInterface | null> | null = rtsLayer!.getPartInterfaceArray(); if (JThrowable.pending !== null) return 0;
        let size: i32 = partInterfaceArray!.length;
        let downgradeCost: i32 = 0;
        let partInterface: BasicWeaponPart | null = null;
        let weaponProperties: WeaponProperties | null = null;
        let downgradeWeaponCost: i32 = 0;
        let currentWeaponCost: i32 = 0;
        for (let index: i32 = size - 1; index >= 0; index--) {
            partInterface = changetype<BasicWeaponPart | null>(JArrays.get(partInterfaceArray, index)); if (JThrowable.pending !== null) return 0;
            { const jt = partInterface!.getWeaponProperties(); if (JThrowable.pending !== null) return 0; weaponProperties = jt; }; if (JThrowable.pending !== null) return 0;
            { const jt = this.getWeaponPropertiesCost(this.createWeaponProperties(weaponProperties, rtsLayer!.getLevel() - 1, rtsLayer!.getLevel())); if (JThrowable.pending !== null) return 0; downgradeWeaponCost = jt; }; if (JThrowable.pending !== null) return 0;
            { const jt = this.getWeaponPropertiesCost(weaponProperties); if (JThrowable.pending !== null) return 0; currentWeaponCost = jt; }; if (JThrowable.pending !== null) return 0;
            downgradeCost += (currentWeaponCost - downgradeWeaponCost);
        } if (JThrowable.pending !== null) return 0;
        downgradeCost = downgradeCost * 9 / 10; if (JThrowable.pending !== null) return 0;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("Total Cost: ")).appendint(downgradeCost)), this, "getDowngradeCost"); if (JThrowable.pending !== null) return 0;
        return downgradeCost;
    }
    

    getUpgradeCost(rtsLayer: RTSLayer | null): i32 {
        if (JThrowable.pending !== null) return 0;
        let upgradeCost: i32 = 0;
        let partInterfaceArray: StaticArray<PartInterface | null> | null = rtsLayer!.getPartInterfaceArray(); if (JThrowable.pending !== null) return 0;
        let size: i32 = partInterfaceArray!.length;
        let partInterface: BasicWeaponPart | null = null;
        let weaponProperties: WeaponProperties | null = null;
        let upgradedWeaponCost: i32 = 0;
        let currentWeaponCost: i32 = 0;
        for (let index: i32 = size - 1; index >= 0; index--) {
            partInterface = changetype<BasicWeaponPart | null>(JArrays.get(partInterfaceArray, index)); if (JThrowable.pending !== null) return 0;
            { const jt = partInterface!.getWeaponProperties(); if (JThrowable.pending !== null) return 0; weaponProperties = jt; }; if (JThrowable.pending !== null) return 0;
            { const jt = this.getWeaponPropertiesCost(this.createWeaponProperties(weaponProperties, rtsLayer!.getLevel() + 1, rtsLayer!.getLevel())); if (JThrowable.pending !== null) return 0; upgradedWeaponCost = jt; }; if (JThrowable.pending !== null) return 0;
            { const jt = this.getWeaponPropertiesCost(weaponProperties); if (JThrowable.pending !== null) return 0; currentWeaponCost = jt; }; if (JThrowable.pending !== null) return 0;
            upgradeCost += (upgradedWeaponCost - currentWeaponCost);
        } if (JThrowable.pending !== null) return 0;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("Total Cost: ")).appendint(upgradeCost)), this, "getUpgradeCost"); if (JThrowable.pending !== null) return 0;
        return upgradeCost;
    }
    

    destroyAndClear(list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let rtsLayer: RTSLayer | null = null;
        for (let index: i32 = list!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            { const jt = changetype<RTSLayer | null>(list!.get(index)); if (JThrowable.pending !== null) return; rtsLayer = jt; }; if (JThrowable.pending !== null) return;
            rtsLayer!.setDestroyed(true); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        list!.clear(); if (JThrowable.pending !== null) return;
    }
    

    createFakeRTSLayerHashtable(baseRaceTrackGeographicMap: BaseRaceTrackGeographicMap | null): ABHashtable | null {
        if (JThrowable.pending !== null) return null;
        let hashtable: ABHashtable | null = jnp<StdUtil | null>(StdUtil.getInstance()).createHashtable(); if (JThrowable.pending !== null) return null;
        let layerManager: FakeLayerManager | null = new FakeLayerManager().jinit_FakeLayerManager_1(GameInfo.NONE); if (JThrowable.pending !== null) return null;
        layerManager!.setGeographicMapInterface(StaticArray.fromArray<BasicGeographicMap | null>([baseRaceTrackGeographicMap])); if (JThrowable.pending !== null) return null;
        hashtable!.put(AllBinaryGameLayerManager.ID, layerManager); if (JThrowable.pending !== null) return null;
        hashtable!.put(jnp<DirectionFactory | null>(DirectionFactory.getInstance()).NAME, jnp<DirectionFactory | null>(DirectionFactory.getInstance()).LEFT); if (JThrowable.pending !== null) return null;
        hashtable!.put(this.groupCommonFactory!.ID, jnp<BasicGroupFactory | null>(BasicGroupFactory.getInstance()).NONE_ARRAY); if (JThrowable.pending !== null) return null;
        return hashtable;
    }
}

