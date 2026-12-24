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
// package org.allbinary.game.input
// import org.allbinary.game.input.form.AssignWaypointsUtil
// import org.allbinary.game.layer.AdvancedRTSGameLayer
// import org.allbinary.game.layer.RTSLayer
// import org.allbinary.game.layer.building.BuildingLayer
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.game.layer.unit.UnitLayer
// import org.allbinary.logic.NullUtil
// import org.allbinary.util.BasicArrayList
// import org.allbinary.logic.util.visitor.Visitor

@global export class SelectAdvancedRTSLayerVisitor extends Visitor {

    jclassName(): string {
        return "org.allbinary.game.input.SelectAdvancedRTSLayerVisitor";
    }
    selectedRTSLayersPlayerGameInput: SelectedRTSLayersPlayerGameInput | null = null;

    jfields_SelectAdvancedRTSLayerVisitor(): void {
    
    }
    

    jinit_SelectAdvancedRTSLayerVisitor_1(selectedRTSLayersPlayerGameInput: SelectedRTSLayersPlayerGameInput | null): SelectAdvancedRTSLayerVisitor {
        if (JThrowable.pending !== null) return this;
        super.jinit_Visitor_0();
        this.jfields_SelectAdvancedRTSLayerVisitor();
        this.selectedRTSLayersPlayerGameInput = selectedRTSLayersPlayerGameInput;
        return this;
    }
    

    visit_1_Object(anyType: Object | null): Object | null {
        if (JThrowable.pending !== null) return null;
        let selectedLayer: CollidableDestroyableDamageableLayer | null = changetype<CollidableDestroyableDamageableLayer | null>(anyType);
        if (selectedLayer != CollidableDestroyableDamageableLayer.getNullInstance() && selectedLayer!.getType() == BuildingLayer.getStaticType()) { if (JThrowable.pending !== null) return null;
            let rtsGameLayer: AdvancedRTSGameLayer | null = changetype<AdvancedRTSGameLayer | null>(selectedLayer);
            let assignWaypointsUtil: AssignWaypointsUtil | null = AssignWaypointsUtil.getInstance(); if (JThrowable.pending !== null) return null;
            let list: BasicArrayList | null = this.selectedRTSLayersPlayerGameInput!.getSelectedBasicArrayList(); if (JThrowable.pending !== null) return null;
            let currentRTSLayer: RTSLayer | null = null;
            let unitLayer: UnitLayer | null = null;
            for (let index: i32 = list!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
                { const jt = changetype<RTSLayer | null>(list!.get(index)); if (JThrowable.pending !== null) return null; currentRTSLayer = jt; }; if (JThrowable.pending !== null) return null;
                if (currentRTSLayer!.getType() == UnitLayer.getStaticType()) { if (JThrowable.pending !== null) return null;
                    unitLayer = changetype<UnitLayer | null>(currentRTSLayer);
                    unitLayer!.setParentLayer(rtsGameLayer); if (JThrowable.pending !== null) return null;
                    assignWaypointsUtil!.set(unitLayer, rtsGameLayer); if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
}

