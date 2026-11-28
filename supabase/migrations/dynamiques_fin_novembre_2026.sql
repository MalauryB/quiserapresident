-- ============================================
-- Migration: Dynamiques des candidats — fin novembre 2026
-- Date: 2026-11-28
-- Description: Réajuste le delta (dynamique) au vu des sondages de fin novembre.
--   * Lisnard     +0.3 → +0.5
--   * Philippe    -0.2 →  0.0
--   * Mélenchon   +0.4 → +0.2
--   * Le Pen       0.0 → -0.2
--   * Glucksmann  -0.1 → -0.3
--   * Retailleau  -0.2 → -0.3
--   * Zemmour     -0.1 → -0.2
--   Inchangé : Attal -0.2.
--
-- Ré-exécutable sans effet de bord.
-- ============================================

BEGIN;

UPDATE candidat SET dynamique =  0.5 WHERE nom = 'David Lisnard';
UPDATE candidat SET dynamique =  0.2 WHERE nom = 'Jean-Luc Mélenchon';
UPDATE candidat SET dynamique =  0.0 WHERE nom = 'Édouard Philippe';
UPDATE candidat SET dynamique = -0.2 WHERE nom = 'Marine Le Pen';
UPDATE candidat SET dynamique = -0.2 WHERE nom = 'Gabriel Attal';
UPDATE candidat SET dynamique = -0.2 WHERE nom = 'Éric Zemmour';
UPDATE candidat SET dynamique = -0.3 WHERE nom = 'Raphaël Glucksmann';
UPDATE candidat SET dynamique = -0.3 WHERE nom = 'Bruno Retailleau';

COMMIT;

-- ============================================
-- Vérification post-migration
-- ============================================
-- SELECT nom, dynamique FROM candidat ORDER BY dynamique DESC;
