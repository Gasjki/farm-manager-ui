<?php
declare(strict_types=1);
namespace App\AcmeDomain\Controller;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
class LegalController extends AbstractController
{
    #[Route('/terms', name: 'terms', methods: ['GET'])]
    public function terms(): Response
    {
        return $this->render('AcmeDomain/legal/terms.html.twig');
    }
    #[Route('/privacy', name: 'privacy', methods: ['GET'])]
    public function privacy(): Response
    {
        return $this->render('AcmeDomain/legal/privacy.html.twig');
    }
    #[Route('/faq', name: 'faq', methods: ['GET'])]
    public function faq(): Response
    {
        return $this->render('AcmeDomain/legal/faq.html.twig');
    }
}
