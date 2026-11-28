-- ============================================
-- Migration: Points de départ — fin novembre 2026
-- Date: 2026-11-28
-- Description: Remplace scores_novembre_2026_report_gauche.sql. Nouvelles
--              moyennes normalisées sur les 8 candidats (total = 100,0).
--   Le Pen 35,2 → 34,2 ; Mélenchon 21,2 → 21,0 ; Lisnard 6,7 → 11,8 ;
--   Glucksmann 13,9 → 11,0 ; Philippe 9,6 → 10,2 ; Attal 5,5 → 4,1 ;
--   Retailleau 4,2 → 4,1 ; Zemmour 3,7 → 3,6.
--
-- Ré-exécutable sans effet de bord.
-- ============================================

BEGIN;

UPDATE candidat SET start_agrege = 34.2, start_personnalise = 34.2 WHERE nom = 'Marine Le Pen';
UPDATE candidat SET start_agrege = 21.0, start_personnalise = 21.0 WHERE nom = 'Jean-Luc Mélenchon';
UPDATE candidat SET start_agrege = 10.2, start_personnalise = 10.2 WHERE nom = 'Édouard Philippe';
UPDATE candidat SET start_agrege = 11.8, start_personnalise = 11.8 WHERE nom = 'David Lisnard';
UPDATE candidat SET start_agrege = 11.0, start_personnalise = 11.0 WHERE nom = 'Raphaël Glucksmann';
UPDATE candidat SET start_agrege =  4.1, start_personnalise =  4.1 WHERE nom = 'Gabriel Attal';
UPDATE candidat SET start_agrege =  4.1, start_personnalise =  4.1 WHERE nom = 'Bruno Retailleau';
UPDATE candidat SET start_agrege =  3.6, start_personnalise =  3.6 WHERE nom = 'Éric Zemmour';

COMMIT;

-- ============================================
-- Vérification post-migration
-- ============================================
-- 8 lignes attendues, total exactement 100,0
-- SELECT c.nom, c.start_personnalise FROM candidat c
--   JOIN parti p ON p.tag = c.parti_tag
--  WHERE p.actif AND c.indice_variante = 0 ORDER BY c.start_personnalise DESC;
