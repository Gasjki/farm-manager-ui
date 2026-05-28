<?php

declare(strict_types=1);

namespace App\AcmeDomain\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class MarketsController extends AbstractController
{
    #[Route('/markets', name: 'markets', methods: ['GET'])]
    public function index(): Response
    {
        return $this->render('AcmeDomain/markets/index.html.twig');
    }
}

