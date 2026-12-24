/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// import org.allbinary.game.layer.RTSPlayerLayerInterface
// import org.allbinary.graphics.form.item.ABCustomItem
// import org.allbinary.string.CommonStrings
// import org.allbinary.game.identification.Group
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.form.ScrollSelectionForm
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface
// import org.allbinary.string.CommonLabels

@global export class CompositeRTSFormInput extends RTSFormInput {

    jclassName(): string {
        return "org.allbinary.game.input.form.CompositeRTSFormInput";
    }
    rtsFormInputArray: StaticArray<RTSFormInput | null> | null = null;
    itemIndex: StaticArray<i32> | null = null;
    isPrimaryWaypointCreator: bool = false;

    jfields_CompositeRTSFormInput(): void {
    
    
    
    }
    

    jinit_CompositeRTSFormInput_3(groupInterface: StaticArray<Group | null> | null, isPrimaryWaypointCreator: bool, itemIndex: StaticArray<i32> | null): CompositeRTSFormInput {
        if (JThrowable.pending !== null) return this;
        super.jinit_RTSFormInput_1(groupInterface);
        this.jfields_CompositeRTSFormInput();
        this.itemIndex = itemIndex;
        this.isPrimaryWaypointCreator = isPrimaryWaypointCreator;
        this.rtsFormInputArray = new StaticArray<RTSFormInput | null>(2);
        JArrays.put(this.rtsFormInputArray, 0, new WaypointRTSFormInput().jinit_WaypointRTSFormInput_2(this.groupInterfaceArray, isPrimaryWaypointCreator)); if (JThrowable.pending !== null) return this;
        JArrays.put(this.rtsFormInputArray, 1, new UnitRTSFormInput().jinit_UnitRTSFormInput_1(this.groupInterfaceArray)); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setAllBinaryGameLayerManager(allBinaryGameLayerManager: AllBinaryGameLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        super.setAllBinaryGameLayerManager(allBinaryGameLayerManager); if (JThrowable.pending !== null) return;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(allBinaryGameLayerManager);
        let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return;
        let size: i32 = this.rtsFormInputArray!.length;
        for (let index: i32 = 0; index < size; index++) {
            jnp(JArrays.get(this.rtsFormInputArray, index)).setAllBinaryGameLayerManager(allBinaryGameLayerManager); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processAtPoint(associatedRtsLayer: CollidableDestroyableDamageableLayer | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, point: GPoint | null): void {
        if (JThrowable.pending !== null) return;
        let scrollSelectionForm: ScrollSelectionForm | null = rtsPlayerLayerInterface!.getCurrentScrollSelectionForm(); if (JThrowable.pending !== null) return;
        let index: i32 = scrollSelectionForm!.getSelectedIndexForPoint(point); if (JThrowable.pending !== null) return;
        if (this.isStickyItemSelected() && associatedRtsLayer == CollidableDestroyableDamageableLayer.getNullInstance()) { if (JThrowable.pending !== null) return;
            if (this.getSelectedStickyItemIndex() <= JArrays.get(this.itemIndex, 0)) { if (JThrowable.pending !== null) return;
                jnp(JArrays.get(this.rtsFormInputArray, 0)).processAtPoint(associatedRtsLayer, rtsPlayerLayerInterface, layerManager, point); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return; if (index > JArrays.get(this.itemIndex, 0)) { if (JThrowable.pending !== null) return;
            jnp(JArrays.get(this.rtsFormInputArray, 1)).processAtPoint(associatedRtsLayer, rtsPlayerLayerInterface, layerManager, point); if (JThrowable.pending !== null) return;
        } } if (JThrowable.pending !== null) return;
    }
    

    processGameSpecific(associatedRtsLayer: CollidableDestroyableDamageableLayer | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, item: ABCustomItem | null, index: i32): void {
        if (JThrowable.pending !== null) return;
        let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(jstr(jstr(jstr(jnp<CommonLabels | null>(CommonLabels.getInstance()).INDEX_LABEL) + jstr(index)) + jstr(" > ")) + jstr(JArrays.get(this.itemIndex, 0)), this, commonStrings!.PROCESS); if (JThrowable.pending !== null) return;
        if (this.isStickyItemSelected() && associatedRtsLayer == CollidableDestroyableDamageableLayer.getNullInstance()) { if (JThrowable.pending !== null) return;
            if (this.getSelectedStickyItemIndex() <= JArrays.get(this.itemIndex, 0)) { if (JThrowable.pending !== null) return;
                jnp(JArrays.get(this.rtsFormInputArray, 0)).processGameSpecific(associatedRtsLayer, rtsPlayerLayerInterface, layerManager, item, index); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return; if (index > JArrays.get(this.itemIndex, 0)) { if (JThrowable.pending !== null) return;
            jnp(JArrays.get(this.rtsFormInputArray, 1)).processGameSpecific(associatedRtsLayer, rtsPlayerLayerInterface, layerManager, item, index); if (JThrowable.pending !== null) return;
        } } if (JThrowable.pending !== null) return;
    }
    

    processSticky(associatedRtsLayer: CollidableDestroyableDamageableLayer | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, point: GPoint | null): bool {
        if (JThrowable.pending !== null) return false;
        return jnp(JArrays.get(this.rtsFormInputArray, 0)).processSticky(associatedRtsLayer, rtsPlayerLayerInterface, layerManager, point);
    }
    

    processStickyGameSpecific(associatedRtsLayer: CollidableDestroyableDamageableLayer | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, item: ABCustomItem | null, index: i32): void {
        if (JThrowable.pending !== null) return;
        jnp(JArrays.get(this.rtsFormInputArray, 0)).processStickyGameSpecific(associatedRtsLayer, rtsPlayerLayerInterface, layerManager, item, index); if (JThrowable.pending !== null) return;
    }
    

    getSelectedStickyItemIndex(): i32 {
        if (JThrowable.pending !== null) return 0;
        return jnp(JArrays.get(this.rtsFormInputArray, 0)).getSelectedStickyItemIndex();
    }
    

    isStickyItemSelected(): bool {
        if (JThrowable.pending !== null) return false;
        return jnp(JArrays.get(this.rtsFormInputArray, 0)).isStickyItemSelected();
    }
    

    setStickyItemSelected(stickyItemSelected: bool): void {
        if (JThrowable.pending !== null) return;
        jnp(JArrays.get(this.rtsFormInputArray, 0)).setStickyItemSelected(stickyItemSelected); if (JThrowable.pending !== null) return;
    }
    

    getSelectedStickyItem(): ABCustomItem | null {
        if (JThrowable.pending !== null) return null;
        return jnp(JArrays.get(this.rtsFormInputArray, 0)).getSelectedStickyItem();
    }
    

    setSelectedStickyItem(selectedStickyItem: ABCustomItem | null): void {
        if (JThrowable.pending !== null) return;
        jnp(JArrays.get(this.rtsFormInputArray, 0)).setSelectedStickyItem(selectedStickyItem); if (JThrowable.pending !== null) return;
    }
}

