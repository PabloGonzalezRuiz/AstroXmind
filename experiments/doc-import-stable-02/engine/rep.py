"""Sugerencias y estado de revisión visual, independientes del contrato lógico."""
import json
from pathlib import Path
from copy import deepcopy
from validator import KINDS, REPS

def catalog(path=None):
    c=json.loads(Path(path or Path(__file__).with_name('catalog.json')).read_text(encoding='utf-8'))
    if set(c['representations'])!=REPS or set(c['logical'])!=KINDS or c['fallback'] not in REPS or not set(c['defaults'])<=KINDS or not set(c['defaults'].values())<=REPS or not set(c['uncertain'])<=KINDS:
        raise ValueError('Catálogo incompatible con contrato 1.0')
    return c

def suggest(node,c=None,explicit=None,uncertain=False):
    c=c or catalog(); k=node['kind']
    if k not in KINDS or explicit is not None and explicit not in REPS: raise ValueError('Tipo o representación inválida')
    r=explicit if explicit is not None else c['defaults'].get(k,c['fallback'])
    return {'id':node['id'],'representation':r,'origin':'explicit' if explicit is not None else 'default','visual_review':bool(uncertain or k in c['uncertain'])}

def select(state,representation):
    if representation not in REPS: raise ValueError('Representación inválida')
    return {**state,'representation':representation,'origin':'manual','visual_review':False}

def confirm(state):
    return {**state,'visual_review':False}

def apply(node,state):
    if node['id']!=state['id'] or state['representation'] not in REPS: raise ValueError('Identidad o representación inválida')
    return {**deepcopy(node),'representation':state['representation']}

def presentation(node,state,c=None):
    c=c or catalog()
    return {'logical_icon':c['logical'][node['kind']], 'representation_icon':c['representations'][state['representation']]['icon'], 'warning_icon':c['warning_icon'] if node['review'] or state['visual_review'] else None,'logical_review':node['review'],'visual_review':state['visual_review']}
