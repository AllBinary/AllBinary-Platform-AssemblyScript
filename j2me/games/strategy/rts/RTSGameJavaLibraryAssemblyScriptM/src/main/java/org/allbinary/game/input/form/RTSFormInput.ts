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
// package org.allbinary.game.input.form
// import org.allbinary.game.identification.GroupCommonFactory
// import org.allbinary.game.layer.RTSLayer
// import org.allbinary.game.layer.RTSPlayerLayerInterface
// import org.allbinary.game.layer.item.LayerInterfaceFactoryImageItem
// import org.allbinary.graphics.form.item.ABCustomItem
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.direction.DirectionFactory
// import org.allbinary.game.identification.Group
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.form.ScrollSelectionForm
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.layer.LayerInterfaceFactoryInterface
// import org.allbinary.logic.StdUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.SimpleGeographicMapCellPositionFactory
// import org.allbinary.util.ABHashtable

@global export class RTSFormInput extends JObject {

    jclassName(): string {
        return "org.allbinary.game.input.form.RTSFormInput";
    }
    logUtil: LogUtil | null = null;
    groupCommonFactory: GroupCommonFactory | null = null;
    hashtable: ABHashtable | null = null;
    newUnconstructedRTSLayerInterfaceArray: StaticArray<CollidableDestroyableDamageableLayer | null> | null = null;
    groupInterfaceArray: StaticArray<Group | null> | null = null;
    selectedGeographicCellPosition: GeographicMapCellPosition | null = null;
    stickyItemSelected: bool = false;
    selectedStickyItemIndex: i32 = 0;
    selectedStickyItem: ABCustomItem | null = null;

    jfields_RTSFormInput(): void {
    this.logUtil = LogUtil.getInstance();
    this.groupCommonFactory = GroupCommonFactory.getInstance();
    this.hashtable = jnp<StdUtil | null>(StdUtil.getInstance()).createHashtable();
    this.newUnconstructedRTSLayerInterfaceArray = new StaticArray<CollidableDestroyableDamageableLayer | null>(7);
    
    this.selectedGeographicCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    this.stickyItemSelected = false;
    this.selectedStickyItemIndex = 0;
    this.selectedStickyItem = ABCustomItem.getNullInstance();
    }
    

    jinit_RTSFormInput_1(groupInterfaceArray: StaticArray<Group | null> | null): RTSFormInput {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_RTSFormInput();
        let size: i32 = this.newUnconstructedRTSLayerInterfaceArray!.length;
        for (let index: i32 = 0; index < size; index++) {
            JArrays.put(this.newUnconstructedRTSLayerInterfaceArray, index, CollidableDestroyableDamageableLayer.getNullInstance()); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        this.groupInterfaceArray = groupInterfaceArray;
        this.hashtable!.put(jnp<DirectionFactory | null>(DirectionFactory.getInstance()).NAME, jnp<DirectionFactory | null>(DirectionFactory.getInstance()).DOWN); if (JThrowable.pending !== null) return this;
        if (groupInterfaceArray != null) {
            this.hashtable!.put(this.groupCommonFactory!.ID, groupInterfaceArray); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setAllBinaryGameLayerManager(allBinaryGameLayerManager: AllBinaryGameLayerManager | null): void {
    }
    

    processAtPoint(associatedRtsLayer: CollidableDestroyableDamageableLayer | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, point: GPoint | null): void {
        if (JThrowable.pending !== null) return;
        let index: i32 = this.getIndexAt(rtsPlayerLayerInterface, point); if (JThrowable.pending !== null) return;
        if (index < 0) {
            return;
        }
        let scrollSelectionForm: ScrollSelectionForm | null = rtsPlayerLayerInterface!.getCurrentScrollSelectionForm(); if (JThrowable.pending !== null) return;
        let item: ABCustomItem | null = scrollSelectionForm!.get(index); if (JThrowable.pending !== null) return;
        if (item == null) {
            return;
        }
        this.processGameSpecific(associatedRtsLayer, rtsPlayerLayerInterface, layerManager, item, index); if (JThrowable.pending !== null) return;
    }
    

    process(layerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        this.setAllBinaryGameLayerManager(changetype<AllBinaryGameLayerManager | null>(layerManager)); if (JThrowable.pending !== null) return;
    }
    

    processGameSpecific(associatedRtsLayer: CollidableDestroyableDamageableLayer | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, item: ABCustomItem | null, index: i32): void {
    }
    

    processSticky(associatedRtsLayer: CollidableDestroyableDamageableLayer | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, point: GPoint | null): bool {
        if (JThrowable.pending !== null) return false;
        let index: i32 = this.getIndexAt(rtsPlayerLayerInterface, point); if (JThrowable.pending !== null) return false;
        if (index < 0) {
            return false;
        }
        let scrollSelectionForm: ScrollSelectionForm | null = rtsPlayerLayerInterface!.getCurrentScrollSelectionForm(); if (JThrowable.pending !== null) return false;
        let item: ABCustomItem | null = scrollSelectionForm!.get(index); if (JThrowable.pending !== null) return false;
        if (item == null) {
            return false;
        }
        this.processStickyGameSpecific(associatedRtsLayer, rtsPlayerLayerInterface, layerManager, item, index); if (JThrowable.pending !== null) return false;
        return true;
    }
    

    processStickyGameSpecific(associatedRtsLayer: CollidableDestroyableDamageableLayer | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, item: ABCustomItem | null, index: i32): void {
    }
    

    getItemAt(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, point: GPoint | null): ABCustomItem | null {
        if (JThrowable.pending !== null) return null;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("Point: ")).append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(point))), this, "getItemAt"); if (JThrowable.pending !== null) return null;
        let scrollSelectionForm: ScrollSelectionForm | null = rtsPlayerLayerInterface!.getCurrentScrollSelectionForm(); if (JThrowable.pending !== null) return null;
        return scrollSelectionForm!.getSelectedItem(point);
    }
    

    getIndexAt(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, point: GPoint | null): i32 {
        if (JThrowable.pending !== null) return 0;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("Point: ")).append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(point))), this, "getItemAt"); if (JThrowable.pending !== null) return 0;
        let scrollSelectionForm: ScrollSelectionForm | null = rtsPlayerLayerInterface!.getCurrentScrollSelectionForm(); if (JThrowable.pending !== null) return 0;
        return scrollSelectionForm!.getSelectedIndexForPoint(point);
    }
    

    getInstance3(layerManager: AllBinaryLayerManager | null, aItem: ABCustomItem | null, geographicMapCellPosition: GeographicMapCellPosition | null): CollidableDestroyableDamageableLayer | null {
        if (JThrowable.pending !== null) return null;
        let item: LayerInterfaceFactoryImageItem | null = changetype<LayerInterfaceFactoryImageItem | null>(aItem);
        let layerInterfaceFactoryInterface: LayerInterfaceFactoryInterface | null = item!.getLayerInterfaceFactoryInterface(); if (JThrowable.pending !== null) return null;
        let cellPoint: GPoint | null = geographicMapCellPosition!.getPoint(); if (JThrowable.pending !== null) return null;
        if (layerInterfaceFactoryInterface != null) {
            this.hashtable!.put(AllBinaryGameLayerManager.ID, layerManager); if (JThrowable.pending !== null) return null;
            return changetype<RTSLayer | null>(layerInterfaceFactoryInterface!.getNextInstance(this.getHashtable(), cellPoint!.getX(), cellPoint!.getY(), cellPoint!.getZ()));
        } if (JThrowable.pending !== null) return null;
        return CollidableDestroyableDamageableLayer.getNullInstance();
    }
    

    getSelectedGeographicCellPosition(): GeographicMapCellPosition | null {
        return this.selectedGeographicCellPosition;
    }
    

    setSelectedGeographicCellPosition(selectedGeographicCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("Selected GeographicMapCellPosition: ")).append(JObject.jtoString(selectedGeographicCellPosition))), this, "setSelectedGeographicCellPosition"); if (JThrowable.pending !== null) return;
        this.selectedGeographicCellPosition = selectedGeographicCellPosition;
    }
    

    isStickyItemSelected(): bool {
        return this.stickyItemSelected;
    }
    

    setStickyItemSelected(stickyItemSelected: bool): void {
        if (JThrowable.pending !== null) return;
        this.stickyItemSelected = stickyItemSelected;
    }
    

    getSelectedStickyItem(): ABCustomItem | null {
        return this.selectedStickyItem;
    }
    

    setSelectedStickyItem(selectedStickyItem: ABCustomItem | null): void {
        if (JThrowable.pending !== null) return;
        this.selectedStickyItem = selectedStickyItem;
    }
    

    getSelectedStickyItemIndex(): i32 {
        return this.selectedStickyItemIndex;
    }
    

    setSelectedStickyItemIndex(selectedStickyItemIndex: i32): void {
        if (JThrowable.pending !== null) return;
        this.selectedStickyItemIndex = selectedStickyItemIndex;
    }
    

    getHashtable(): ABHashtable | null {
        return this.hashtable;
    }
}

